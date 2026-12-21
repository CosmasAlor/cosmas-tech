"use server";

import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import type { Prisma } from "@/generated/prisma/client";
import { z } from "zod";
import {
  AccountStatus,
  HostingQuoteBilling,
  HostingQuoteStatus,
  OrderStatus,
  SupportStatus,
  UserRole,
} from "@/generated/prisma/enums";
import { auth } from "@/lib/auth/config";
import { prisma } from "@/lib/database/prisma";
import { HOSTING_ENQUIRY_SUBJECT, supportTicketTransitions } from "./constants";

const hostingEnquirySchema = z.object({
  routerCount: z.coerce.number().int().min(1).max(1000),
  estimatedUsers: z.string().trim().max(80),
  currentSetup: z.string().trim().min(10).max(2000),
  requirements: z.string().trim().min(10).max(2000),
});

const statusUpdateSchema = z.object({
  ticketId: z.string().trim().min(1).max(50),
  status: z.enum([
    SupportStatus.OPEN,
    SupportStatus.ASSIGNED,
    SupportStatus.WAITING_ON_CUSTOMER,
    SupportStatus.RESOLVED,
    SupportStatus.CLOSED,
  ]),
});

const hostingEnquiryReplySchema = z.object({
  ticketId: z.string().trim().min(1).max(50),
  body: z.string().trim().min(1).max(2000),
});

const hostingQuoteSchema = z.object({
  ticketId: z.string().trim().min(1).max(50),
  description: z.string().trim().min(10).max(1500),
  amount: z
    .string()
    .trim()
    .regex(/^\d{1,10}(?:\.\d{1,2})?$/)
    .refine((amount) => Number(amount) > 0),
  currency: z.string().trim().toUpperCase().regex(/^[A-Z]{3}$/),
  billingType: z.enum([HostingQuoteBilling.ONE_TIME, HostingQuoteBilling.MONTHLY]),
  expiresAt: z.union([z.literal(""), z.iso.date()]).optional(),
});

const quoteIdSchema = z.object({
  quoteId: z.string().trim().min(1).max(50),
});

async function lockHostingEnquiry(transaction: Prisma.TransactionClient, ticketId: string) {
  await transaction.$queryRaw`SELECT "id" FROM "SupportTicket" WHERE "id" = ${ticketId} FOR UPDATE`;
}

export async function submitHostingEnquiry(formData: FormData) {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/login");
  }

  const customer = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { status: true },
  });
  if (
    !customer ||
    (customer.status !== AccountStatus.ACTIVE && customer.status !== AccountStatus.PENDING_VERIFICATION)
  ) {
    redirect("/login");
  }

  const parsed = hostingEnquirySchema.safeParse({
    routerCount: formData.get("routerCount"),
    estimatedUsers: formData.get("estimatedUsers"),
    currentSetup: formData.get("currentSetup"),
    requirements: formData.get("requirements"),
  });
  if (!parsed.success) {
    redirect("/dashboard/hosting-request?error=invalid");
  }

  const message = [
    `MikroTik routers: ${parsed.data.routerCount}`,
    `Estimated users: ${parsed.data.estimatedUsers || "Not specified"}`,
    `Current setup:\n${parsed.data.currentSetup}`,
    `Requirements:\n${parsed.data.requirements}`,
  ].join("\n\n");

  await prisma.supportTicket.create({
    data: {
      userId: session.user.id,
      subject: HOSTING_ENQUIRY_SUBJECT,
      status: SupportStatus.OPEN,
      messages: {
        create: {
          authorId: session.user.id,
          body: message,
          internal: false,
        },
      },
    },
  });

  revalidatePath("/admin");
  revalidatePath("/dashboard");
  redirect("/dashboard/hosting-request?sent=1");
}

export async function updateHostingEnquiryStatus(formData: FormData) {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/login");
  }

  const administrator = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { role: true, status: true },
  });
  if (
    !administrator ||
    administrator.status !== AccountStatus.ACTIVE ||
    (administrator.role !== UserRole.ADMINISTRATOR && administrator.role !== UserRole.SUPER_ADMINISTRATOR)
  ) {
    redirect("/dashboard");
  }

  const parsed = statusUpdateSchema.safeParse({
    ticketId: formData.get("ticketId"),
    status: formData.get("status"),
  });
  if (!parsed.success) {
    throw new Error("Invalid Mikhmon enquiry status update.");
  }

  await prisma.$transaction(async (transaction) => {
    await lockHostingEnquiry(transaction, parsed.data.ticketId);

    const ticket = await transaction.supportTicket.findFirst({
      where: {
        id: parsed.data.ticketId,
        subject: HOSTING_ENQUIRY_SUBJECT,
      },
      select: { status: true },
    });

    if (!ticket || !supportTicketTransitions[ticket.status].includes(parsed.data.status)) {
      throw new Error("The Mikhmon enquiry was not found or cannot transition to that status.");
    }

    const updateResult = await transaction.supportTicket.updateMany({
      where: {
        id: parsed.data.ticketId,
        subject: HOSTING_ENQUIRY_SUBJECT,
        status: ticket.status,
      },
      data: {
        status: parsed.data.status,
        ...(parsed.data.status === SupportStatus.ASSIGNED ? { assignedTo: session.user.id } : {}),
      },
    });

    if (updateResult.count !== 1) {
      throw new Error("The Mikhmon enquiry changed before the status update completed. Refresh and try again.");
    }

    await transaction.auditLog.create({
      data: {
        actorUserId: session.user.id,
        action: "SUPPORT_TICKET_STATUS_UPDATED",
        entityType: "SupportTicket",
        entityId: parsed.data.ticketId,
        metadata: {
          from: ticket.status,
          to: parsed.data.status,
        },
      },
    });

    if (
      parsed.data.status === SupportStatus.RESOLVED ||
      parsed.data.status === SupportStatus.CLOSED
    ) {
      const cancelledQuotes = await transaction.hostingQuote.updateMany({
        where: {
          ticketId: parsed.data.ticketId,
          status: HostingQuoteStatus.SENT,
        },
        data: { status: HostingQuoteStatus.CANCELLED },
      });

      if (cancelledQuotes.count > 0) {
        await transaction.auditLog.create({
          data: {
            actorUserId: session.user.id,
            action: "HOSTING_QUOTES_CANCELLED",
            entityType: "SupportTicket",
            entityId: parsed.data.ticketId,
            metadata: { count: cancelledQuotes.count, reason: parsed.data.status },
          },
        });
      }
    }
  });

  revalidatePath("/admin");
  revalidatePath("/dashboard");
}

export async function sendCustomerHostingEnquiryReply(formData: FormData) {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/login");
  }

  const customer = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { role: true, status: true },
  });
  if (
    !customer ||
    customer.role !== UserRole.CUSTOMER ||
    (customer.status !== AccountStatus.ACTIVE && customer.status !== AccountStatus.PENDING_VERIFICATION)
  ) {
    redirect("/dashboard");
  }

  const parsed = hostingEnquiryReplySchema.safeParse({
    ticketId: formData.get("ticketId"),
    body: formData.get("body"),
  });
  if (!parsed.success) {
    throw new Error("Enter a reply of no more than 2,000 characters.");
  }

  await prisma.$transaction(async (transaction) => {
    const ticket = await transaction.supportTicket.findFirst({
      where: {
        id: parsed.data.ticketId,
        userId: session.user.id,
        subject: HOSTING_ENQUIRY_SUBJECT,
      },
      select: { status: true, assignedTo: true },
    });

    if (!ticket || ticket.status === SupportStatus.RESOLVED || ticket.status === SupportStatus.CLOSED) {
      throw new Error("This hosting enquiry cannot receive replies.");
    }

    const nextStatus =
      ticket.status === SupportStatus.WAITING_ON_CUSTOMER
        ? ticket.assignedTo
          ? SupportStatus.ASSIGNED
          : SupportStatus.OPEN
        : ticket.status;

    if (
      nextStatus !== ticket.status &&
      !supportTicketTransitions[ticket.status].includes(nextStatus)
    ) {
      throw new Error("This hosting enquiry cannot transition after the reply.");
    }

    await transaction.supportMessage.create({
      data: {
        ticketId: parsed.data.ticketId,
        authorId: session.user.id,
        body: parsed.data.body,
        internal: false,
      },
    });

    if (nextStatus !== ticket.status) {
      const updateResult = await transaction.supportTicket.updateMany({
        where: {
          id: parsed.data.ticketId,
          userId: session.user.id,
          subject: HOSTING_ENQUIRY_SUBJECT,
          status: ticket.status,
        },
        data: { status: nextStatus },
      });

      if (updateResult.count !== 1) {
        throw new Error("The hosting enquiry changed before your reply was saved. Refresh and try again.");
      }

      await transaction.auditLog.create({
        data: {
          actorUserId: session.user.id,
          action: "SUPPORT_TICKET_STATUS_UPDATED",
          entityType: "SupportTicket",
          entityId: parsed.data.ticketId,
          metadata: { from: ticket.status, to: nextStatus },
        },
      });
    }

    await transaction.auditLog.create({
      data: {
        actorUserId: session.user.id,
        action: "CUSTOMER_SUPPORT_REPLY_SENT",
        entityType: "SupportTicket",
        entityId: parsed.data.ticketId,
      },
    });
  });

  revalidatePath("/admin");
  revalidatePath("/dashboard");
}

export async function sendAdminHostingEnquiryReply(formData: FormData) {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/login");
  }

  const administrator = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { role: true, status: true },
  });
  if (
    !administrator ||
    administrator.status !== AccountStatus.ACTIVE ||
    (administrator.role !== UserRole.ADMINISTRATOR && administrator.role !== UserRole.SUPER_ADMINISTRATOR)
  ) {
    redirect("/dashboard");
  }

  const parsed = hostingEnquiryReplySchema.safeParse({
    ticketId: formData.get("ticketId"),
    body: formData.get("body"),
  });
  if (!parsed.success) {
    throw new Error("Enter a reply of no more than 2,000 characters.");
  }

  await prisma.$transaction(async (transaction) => {
    await lockHostingEnquiry(transaction, parsed.data.ticketId);

    const ticket = await transaction.supportTicket.findFirst({
      where: {
        id: parsed.data.ticketId,
        subject: HOSTING_ENQUIRY_SUBJECT,
      },
      select: { status: true, assignedTo: true },
    });

    if (!ticket || ticket.status === SupportStatus.RESOLVED || ticket.status === SupportStatus.CLOSED) {
      throw new Error("This hosting enquiry cannot receive replies.");
    }

    if (
      ticket.status !== SupportStatus.WAITING_ON_CUSTOMER &&
      !supportTicketTransitions[ticket.status].includes(SupportStatus.WAITING_ON_CUSTOMER)
    ) {
      throw new Error("This hosting enquiry cannot transition after the reply.");
    }

    await transaction.supportMessage.create({
      data: {
        ticketId: parsed.data.ticketId,
        authorId: session.user.id,
        body: parsed.data.body,
        internal: false,
      },
    });

    const updateResult = await transaction.supportTicket.updateMany({
      where: {
        id: parsed.data.ticketId,
        subject: HOSTING_ENQUIRY_SUBJECT,
        status: ticket.status,
      },
      data: {
        status: SupportStatus.WAITING_ON_CUSTOMER,
        ...(ticket.assignedTo ? {} : { assignedTo: session.user.id }),
      },
    });

    if (updateResult.count !== 1) {
      throw new Error("The hosting enquiry changed before your reply was saved. Refresh and try again.");
    }

    if (ticket.status !== SupportStatus.WAITING_ON_CUSTOMER) {
      await transaction.auditLog.create({
        data: {
          actorUserId: session.user.id,
          action: "SUPPORT_TICKET_STATUS_UPDATED",
          entityType: "SupportTicket",
          entityId: parsed.data.ticketId,
          metadata: { from: ticket.status, to: SupportStatus.WAITING_ON_CUSTOMER },
        },
      });
    }

    await transaction.auditLog.create({
      data: {
        actorUserId: session.user.id,
        action: "ADMIN_SUPPORT_REPLY_SENT",
        entityType: "SupportTicket",
        entityId: parsed.data.ticketId,
      },
    });
  });

  revalidatePath("/admin");
  revalidatePath("/dashboard");
}

export async function sendHostingQuote(formData: FormData) {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/login");
  }

  const administrator = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { role: true, status: true },
  });
  if (
    !administrator ||
    administrator.status !== AccountStatus.ACTIVE ||
    (administrator.role !== UserRole.ADMINISTRATOR && administrator.role !== UserRole.SUPER_ADMINISTRATOR)
  ) {
    redirect("/dashboard");
  }

  const parsed = hostingQuoteSchema.safeParse({
    ticketId: formData.get("ticketId"),
    description: formData.get("description"),
    amount: formData.get("amount"),
    currency: formData.get("currency"),
    billingType: formData.get("billingType"),
    expiresAt: formData.get("expiresAt"),
  });
  if (!parsed.success) {
    throw new Error("Enter a valid quote description, amount, currency, and billing type.");
  }

  const expiresAt = parsed.data.expiresAt
    ? new Date(`${parsed.data.expiresAt}T23:59:59.999Z`)
    : null;
  if (expiresAt && expiresAt <= new Date()) {
    throw new Error("The quote expiry date must be today or later.");
  }

  await prisma.$transaction(async (transaction) => {
    await lockHostingEnquiry(transaction, parsed.data.ticketId);

    const ticket = await transaction.supportTicket.findFirst({
      where: {
        id: parsed.data.ticketId,
        subject: HOSTING_ENQUIRY_SUBJECT,
      },
      select: { userId: true, status: true, assignedTo: true },
    });

    if (!ticket || ticket.status === SupportStatus.RESOLVED || ticket.status === SupportStatus.CLOSED) {
      throw new Error("This hosting enquiry cannot receive a quote.");
    }

    if (
      ticket.status !== SupportStatus.WAITING_ON_CUSTOMER &&
      !supportTicketTransitions[ticket.status].includes(SupportStatus.WAITING_ON_CUSTOMER)
    ) {
      throw new Error("This hosting enquiry cannot transition to quote review.");
    }

    const acceptedQuote = await transaction.hostingQuote.findFirst({
      where: {
        ticketId: parsed.data.ticketId,
        status: HostingQuoteStatus.ACCEPTED,
      },
      select: { id: true },
    });
    if (acceptedQuote) {
      throw new Error("An accepted quote already has an order under review for this enquiry.");
    }

    const cancelledQuotes = await transaction.hostingQuote.updateMany({
      where: { ticketId: parsed.data.ticketId, status: HostingQuoteStatus.SENT },
      data: { status: HostingQuoteStatus.CANCELLED },
    });

    const quote = await transaction.hostingQuote.create({
      data: {
        ticketId: parsed.data.ticketId,
        customerId: ticket.userId,
        createdById: session.user.id,
        description: parsed.data.description,
        amount: parsed.data.amount,
        currency: parsed.data.currency,
        billingType: parsed.data.billingType,
        expiresAt,
      },
    });

    const billingLabel =
      parsed.data.billingType === HostingQuoteBilling.MONTHLY
        ? "per month (recurring)"
        : "one-time";
    const expiryLabel = expiresAt
      ? `Valid through: ${parsed.data.expiresAt}`
      : "No expiry date was set.";

    await transaction.supportMessage.create({
      data: {
        ticketId: parsed.data.ticketId,
        authorId: session.user.id,
        body: [
          "A formal Mikhmon hosting quote is ready for your review.",
          `Scope: ${parsed.data.description}`,
          `Price: ${parsed.data.currency} ${parsed.data.amount} ${billingLabel}.`,
          expiryLabel,
          "Accepting creates a draft order for admin review only. It does not charge you, create a subscription, or start provisioning.",
        ].join("\n\n"),
        internal: false,
      },
    });

    const updateResult = await transaction.supportTicket.updateMany({
      where: {
        id: parsed.data.ticketId,
        subject: HOSTING_ENQUIRY_SUBJECT,
        status: ticket.status,
      },
      data: {
        status: SupportStatus.WAITING_ON_CUSTOMER,
        ...(ticket.assignedTo ? {} : { assignedTo: session.user.id }),
      },
    });

    if (updateResult.count !== 1) {
      throw new Error("The enquiry changed before the quote was sent. Refresh and try again.");
    }

    if (cancelledQuotes.count > 0) {
      await transaction.auditLog.create({
        data: {
          actorUserId: session.user.id,
          action: "HOSTING_QUOTES_CANCELLED",
          entityType: "SupportTicket",
          entityId: parsed.data.ticketId,
          metadata: { count: cancelledQuotes.count, reason: "REPLACED_BY_NEW_QUOTE" },
        },
      });
    }

    if (ticket.status !== SupportStatus.WAITING_ON_CUSTOMER) {
      await transaction.auditLog.create({
        data: {
          actorUserId: session.user.id,
          action: "SUPPORT_TICKET_STATUS_UPDATED",
          entityType: "SupportTicket",
          entityId: parsed.data.ticketId,
          metadata: { from: ticket.status, to: SupportStatus.WAITING_ON_CUSTOMER },
        },
      });
    }

    await transaction.auditLog.create({
      data: {
        actorUserId: session.user.id,
        action: "HOSTING_QUOTE_SENT",
        entityType: "HostingQuote",
        entityId: quote.id,
        metadata: {
          ticketId: parsed.data.ticketId,
          amount: parsed.data.amount,
          currency: parsed.data.currency,
          billingType: parsed.data.billingType,
        },
      },
    });
  });

  revalidatePath("/admin");
  revalidatePath("/dashboard");
}

export async function acceptHostingQuote(formData: FormData) {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/login");
  }

  const customer = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { role: true, status: true },
  });
  if (
    !customer ||
    customer.role !== UserRole.CUSTOMER ||
    (customer.status !== AccountStatus.ACTIVE && customer.status !== AccountStatus.PENDING_VERIFICATION)
  ) {
    redirect("/dashboard");
  }

  const parsed = quoteIdSchema.safeParse({ quoteId: formData.get("quoteId") });
  if (!parsed.success) {
    throw new Error("Invalid hosting quote.");
  }

  await prisma.$transaction(async (transaction) => {
    const quoteReference = await transaction.hostingQuote.findFirst({
      where: { id: parsed.data.quoteId, customerId: session.user.id },
      select: { ticketId: true },
    });
    if (!quoteReference) {
      throw new Error("This quote is no longer available for acceptance.");
    }

    await lockHostingEnquiry(transaction, quoteReference.ticketId);

    const quote = await transaction.hostingQuote.findFirst({
      where: { id: parsed.data.quoteId, customerId: session.user.id },
      select: {
        id: true,
        ticketId: true,
        description: true,
        amount: true,
        currency: true,
        billingType: true,
        status: true,
        orderId: true,
        expiresAt: true,
        ticket: { select: { userId: true, subject: true, status: true, assignedTo: true } },
      },
    });

    if (!quote || quote.status !== HostingQuoteStatus.SENT || quote.orderId) {
      throw new Error("This quote is no longer available for acceptance.");
    }

    if (quote.expiresAt && quote.expiresAt <= new Date()) {
      const expired = await transaction.hostingQuote.updateMany({
        where: { id: quote.id, status: HostingQuoteStatus.SENT },
        data: { status: HostingQuoteStatus.EXPIRED },
      });
      if (expired.count !== 1) {
        throw new Error("The quote changed before its expiry could be recorded.");
      }
      await transaction.auditLog.create({
        data: {
          actorUserId: session.user.id,
          action: "HOSTING_QUOTE_EXPIRED",
          entityType: "HostingQuote",
          entityId: quote.id,
        },
      });
      return;
    }

    if (
      quote.ticket.userId !== session.user.id ||
      quote.ticket.subject !== HOSTING_ENQUIRY_SUBJECT ||
      quote.ticket.status === SupportStatus.RESOLVED ||
      quote.ticket.status === SupportStatus.CLOSED
    ) {
      const cancelled = await transaction.hostingQuote.updateMany({
        where: { id: quote.id, status: HostingQuoteStatus.SENT },
        data: { status: HostingQuoteStatus.CANCELLED },
      });
      if (cancelled.count !== 1) {
        throw new Error("The quote changed before it could be cancelled.");
      }
      await transaction.auditLog.create({
        data: {
          actorUserId: session.user.id,
          action: "HOSTING_QUOTE_CANCELLED",
          entityType: "HostingQuote",
          entityId: quote.id,
          metadata: { reason: "ENQUIRY_CLOSED" },
        },
      });
      return;
    }

    const acceptedSiblingQuote = await transaction.hostingQuote.findFirst({
      where: {
        ticketId: quote.ticketId,
        status: HostingQuoteStatus.ACCEPTED,
      },
      select: { id: true },
    });
    if (acceptedSiblingQuote) {
      throw new Error("Another quote has already been accepted for this enquiry.");
    }

    const service = await transaction.service.upsert({
      where: { slug: "mikhmon-hosting" },
      create: {
        name: "Mikhmon Hosting",
        slug: "mikhmon-hosting",
        description: "Customer-specific Mikhmon hosting, scoped by a manual quote.",
        active: false,
      },
      update: {},
      select: { id: true },
    });

    const orderNumber = `CT-${randomUUID().toUpperCase()}`;
    const order = await transaction.order.create({
      data: {
        orderNumber,
        userId: session.user.id,
        status: OrderStatus.DRAFT,
        currency: quote.currency,
        totalAmount: quote.amount,
        items: {
          create: {
            serviceId: service.id,
            name:
              quote.billingType === HostingQuoteBilling.MONTHLY
                ? "Mikhmon hosting (monthly)"
                : "Mikhmon hosting (one-time)",
            quantity: 1,
            unitAmount: quote.amount,
            totalAmount: quote.amount,
          },
        },
      },
      select: { id: true, orderNumber: true },
    });

    const acceptedAt = new Date();
    const accepted = await transaction.hostingQuote.updateMany({
      where: {
        id: quote.id,
        customerId: session.user.id,
        status: HostingQuoteStatus.SENT,
        orderId: null,
      },
      data: {
        status: HostingQuoteStatus.ACCEPTED,
        acceptedAt,
        orderId: order.id,
      },
    });
    if (accepted.count !== 1) {
      throw new Error("The quote changed before acceptance completed. Refresh and try again.");
    }

    const nextTicketStatus =
      quote.ticket.status === SupportStatus.WAITING_ON_CUSTOMER
        ? quote.ticket.assignedTo
          ? SupportStatus.ASSIGNED
          : SupportStatus.OPEN
        : quote.ticket.status;

    if (nextTicketStatus !== quote.ticket.status) {
      if (!supportTicketTransitions[quote.ticket.status].includes(nextTicketStatus)) {
        throw new Error("The hosting enquiry cannot transition after quote acceptance.");
      }

      const updatedTicket = await transaction.supportTicket.updateMany({
        where: {
          id: quote.ticketId,
          subject: HOSTING_ENQUIRY_SUBJECT,
          status: quote.ticket.status,
        },
        data: { status: nextTicketStatus },
      });
      if (updatedTicket.count !== 1) {
        throw new Error("The enquiry changed before acceptance completed. Refresh and try again.");
      }

      await transaction.auditLog.create({
        data: {
          actorUserId: session.user.id,
          action: "SUPPORT_TICKET_STATUS_UPDATED",
          entityType: "SupportTicket",
          entityId: quote.ticketId,
          metadata: { from: quote.ticket.status, to: nextTicketStatus },
        },
      });
    }

    await transaction.auditLog.create({
      data: {
        actorUserId: session.user.id,
        action: "HOSTING_QUOTE_ACCEPTED",
        entityType: "HostingQuote",
        entityId: quote.id,
        metadata: { orderId: order.id, orderNumber: order.orderNumber },
      },
    });
    await transaction.auditLog.create({
      data: {
        actorUserId: session.user.id,
        action: "DRAFT_ORDER_CREATED_FROM_QUOTE",
        entityType: "Order",
        entityId: order.id,
        metadata: { quoteId: quote.id },
      },
    });
  });

  revalidatePath("/admin");
  revalidatePath("/dashboard");
}

export async function declineHostingQuote(formData: FormData) {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/login");
  }

  const customer = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { role: true, status: true },
  });
  if (
    !customer ||
    customer.role !== UserRole.CUSTOMER ||
    (customer.status !== AccountStatus.ACTIVE && customer.status !== AccountStatus.PENDING_VERIFICATION)
  ) {
    redirect("/dashboard");
  }

  const parsed = quoteIdSchema.safeParse({ quoteId: formData.get("quoteId") });
  if (!parsed.success) {
    throw new Error("Invalid hosting quote.");
  }

  await prisma.$transaction(async (transaction) => {
    const quoteReference = await transaction.hostingQuote.findFirst({
      where: { id: parsed.data.quoteId, customerId: session.user.id },
      select: { ticketId: true },
    });
    if (!quoteReference) {
      throw new Error("This quote is no longer available to decline.");
    }

    await lockHostingEnquiry(transaction, quoteReference.ticketId);

    const quote = await transaction.hostingQuote.findFirst({
      where: { id: parsed.data.quoteId, customerId: session.user.id },
      select: {
        id: true,
        ticketId: true,
        status: true,
        expiresAt: true,
        ticket: { select: { userId: true, subject: true, status: true, assignedTo: true } },
      },
    });

    if (!quote || quote.status !== HostingQuoteStatus.SENT) {
      throw new Error("This quote is no longer available to decline.");
    }
    if (
      quote.ticket.userId !== session.user.id ||
      quote.ticket.subject !== HOSTING_ENQUIRY_SUBJECT
    ) {
      throw new Error("This quote does not belong to your hosting enquiry.");
    }

    const nextQuoteStatus =
      quote.expiresAt && quote.expiresAt <= new Date()
        ? HostingQuoteStatus.EXPIRED
        : HostingQuoteStatus.DECLINED;
    const declinedAt = nextQuoteStatus === HostingQuoteStatus.DECLINED ? new Date() : null;
    const updatedQuote = await transaction.hostingQuote.updateMany({
      where: {
        id: quote.id,
        customerId: session.user.id,
        status: HostingQuoteStatus.SENT,
      },
      data: {
        status: nextQuoteStatus,
        declinedAt,
      },
    });
    if (updatedQuote.count !== 1) {
      throw new Error("The quote changed before your decision was recorded.");
    }

    if (quote.ticket.status === SupportStatus.WAITING_ON_CUSTOMER) {
      const nextTicketStatus = quote.ticket.assignedTo
        ? SupportStatus.ASSIGNED
        : SupportStatus.OPEN;
      const updatedTicket = await transaction.supportTicket.updateMany({
        where: {
          id: quote.ticketId,
          status: SupportStatus.WAITING_ON_CUSTOMER,
        },
        data: { status: nextTicketStatus },
      });
      if (updatedTicket.count !== 1) {
        throw new Error("The enquiry changed before your decision was recorded.");
      }

      await transaction.auditLog.create({
        data: {
          actorUserId: session.user.id,
          action: "SUPPORT_TICKET_STATUS_UPDATED",
          entityType: "SupportTicket",
          entityId: quote.ticketId,
          metadata: { from: SupportStatus.WAITING_ON_CUSTOMER, to: nextTicketStatus },
        },
      });
    }

    await transaction.auditLog.create({
      data: {
        actorUserId: session.user.id,
        action:
          nextQuoteStatus === HostingQuoteStatus.EXPIRED
            ? "HOSTING_QUOTE_EXPIRED"
            : "HOSTING_QUOTE_DECLINED",
        entityType: "HostingQuote",
        entityId: quote.id,
      },
    });
  });

  revalidatePath("/admin");
  revalidatePath("/dashboard");
}
