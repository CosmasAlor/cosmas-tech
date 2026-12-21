"use server";

import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import {
  AccountStatus,
  OrderStatus,
  PaymentStatus,
  UserRole,
} from "@/generated/prisma/enums";
import { auth } from "@/lib/auth/config";
import { prisma } from "@/lib/database/prisma";
import { CASH_PAYMENT_METHOD } from "./constants";

const cashClaimSchema = z.object({
  orderId: z.string().trim().min(1).max(50),
});

const cashReviewSchema = z.object({
  paymentId: z.string().trim().min(1).max(50),
  decision: z.enum(["verify", "reject"]),
  reason: z.string().trim().max(500),
});

export async function submitCashPaymentClaim(formData: FormData) {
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
    (customer.status !== AccountStatus.ACTIVE &&
      customer.status !== AccountStatus.PENDING_VERIFICATION)
  ) {
    redirect("/dashboard");
  }

  const parsed = cashClaimSchema.safeParse({ orderId: formData.get("orderId") });
  if (!parsed.success) {
    throw new Error("Invalid order for cash-payment confirmation.");
  }

  await prisma.$transaction(async (transaction) => {
    const orderReference = await transaction.order.findFirst({
      where: { id: parsed.data.orderId, userId: session.user.id },
      select: { id: true },
    });
    if (!orderReference) {
      throw new Error("This order does not belong to your account.");
    }

    await transaction.$queryRaw`SELECT "id" FROM "Order" WHERE "id" = ${orderReference.id} FOR UPDATE`;

    const order = await transaction.order.findFirst({
      where: {
        id: orderReference.id,
        userId: session.user.id,
        status: OrderStatus.PENDING,
      },
      select: {
        id: true,
        orderNumber: true,
        currency: true,
        totalAmount: true,
        hostingQuote: { select: { id: true } },
      },
    });
    if (!order?.hostingQuote) {
      throw new Error("Only an approved hosting-quote order can report a cash payment.");
    }

    const existingPayment = await transaction.payment.findFirst({
      where: {
        orderId: order.id,
        status: { in: [PaymentStatus.PENDING, PaymentStatus.VERIFIED] },
      },
      select: { id: true },
    });
    if (existingPayment) {
      throw new Error("A cash payment is already awaiting review or has been verified.");
    }

    const payment = await transaction.payment.create({
      data: {
        paymentReference: `CASH-${randomUUID().replace(/-/g, "").toUpperCase()}`,
        orderId: order.id,
        userId: session.user.id,
        amount: order.totalAmount,
        currency: order.currency,
        method: CASH_PAYMENT_METHOD,
        status: PaymentStatus.PENDING,
      },
      select: { id: true, paymentReference: true },
    });

    await transaction.auditLog.create({
      data: {
        actorUserId: session.user.id,
        action: "CASH_PAYMENT_SUBMITTED",
        entityType: "Payment",
        entityId: payment.id,
        metadata: {
          orderId: order.id,
          orderNumber: order.orderNumber,
          paymentReference: payment.paymentReference,
          amount: order.totalAmount.toString(),
          currency: order.currency,
        },
      },
    });
  });

  revalidatePath("/dashboard");
  revalidatePath("/admin");
  revalidatePath("/admin/payments");
}

export async function reviewCashPayment(formData: FormData) {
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
    (administrator.role !== UserRole.ADMINISTRATOR &&
      administrator.role !== UserRole.SUPER_ADMINISTRATOR)
  ) {
    redirect("/dashboard");
  }

  const parsed = cashReviewSchema.safeParse({
    paymentId: formData.get("paymentId"),
    decision: formData.get("decision"),
    reason: String(formData.get("reason") ?? ""),
  });
  if (!parsed.success || (parsed.data.decision === "reject" && !parsed.data.reason)) {
    throw new Error("Provide a valid cash-payment decision and a reason when rejecting.");
  }

  await prisma.$transaction(async (transaction) => {
    const paymentReference = await transaction.payment.findFirst({
      where: {
        id: parsed.data.paymentId,
        method: CASH_PAYMENT_METHOD,
        status: PaymentStatus.PENDING,
      },
      select: { orderId: true },
    });
    if (!paymentReference) {
      throw new Error("This cash payment is no longer waiting for review.");
    }

    await transaction.$queryRaw`SELECT "id" FROM "Order" WHERE "id" = ${paymentReference.orderId} FOR UPDATE`;

    const payment = await transaction.payment.findFirst({
      where: {
        id: parsed.data.paymentId,
        method: CASH_PAYMENT_METHOD,
        status: PaymentStatus.PENDING,
      },
      select: {
        id: true,
        amount: true,
        currency: true,
        orderId: true,
        order: {
          select: {
            orderNumber: true,
            status: true,
            hostingQuote: { select: { id: true } },
          },
        },
      },
    });
    if (!payment || !payment.order.hostingQuote || payment.order.status !== OrderStatus.PENDING) {
      throw new Error("This cash payment is not attached to an approved hosting order.");
    }

    const nextPaymentStatus =
      parsed.data.decision === "verify" ? PaymentStatus.VERIFIED : PaymentStatus.REJECTED;
    const updatedPayment = await transaction.payment.updateMany({
      where: {
        id: payment.id,
        method: CASH_PAYMENT_METHOD,
        status: PaymentStatus.PENDING,
      },
      data: {
        status: nextPaymentStatus,
        verifiedAt: parsed.data.decision === "verify" ? new Date() : null,
        rejectedReason: parsed.data.decision === "reject" ? parsed.data.reason : null,
      },
    });
    if (updatedPayment.count !== 1) {
      throw new Error("The cash-payment status changed during review. Refresh and try again.");
    }

    if (parsed.data.decision === "verify") {
      const updatedOrder = await transaction.order.updateMany({
        where: { id: payment.orderId, status: OrderStatus.PENDING },
        data: { status: OrderStatus.PAID },
      });
      if (updatedOrder.count !== 1) {
        throw new Error("The order changed during payment verification. Refresh and try again.");
      }
    }

    await transaction.auditLog.create({
      data: {
        actorUserId: session.user.id,
        action:
          parsed.data.decision === "verify"
            ? "CASH_PAYMENT_VERIFIED"
            : "CASH_PAYMENT_REJECTED",
        entityType: "Payment",
        entityId: payment.id,
        metadata: {
          orderId: payment.orderId,
          orderNumber: payment.order.orderNumber,
          amount: payment.amount.toString(),
          currency: payment.currency,
          ...(parsed.data.decision === "reject" ? { reason: parsed.data.reason } : {}),
        },
      },
    });
  });

  revalidatePath("/admin");
  revalidatePath("/admin/payments");
  revalidatePath("/dashboard");
  redirect(
    `/admin/payments?updated=${parsed.data.decision === "verify" ? "verified" : "rejected"}`,
  );
}
