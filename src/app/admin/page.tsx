import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Activity, ClipboardCheck, CreditCard, MessageSquare, Users } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { StatusPill } from "@/components/dashboard/status-pill";
import { auth } from "@/lib/auth/config";
import { prisma } from "@/lib/database/prisma";
import {
  AccountStatus,
  HostingQuoteBilling,
  HostingQuoteStatus,
  MikhmonStatus,
  OrderStatus,
  PaymentStatus,
  SupportStatus,
  UserRole,
} from "@/generated/prisma/enums";
import {
  sendAdminHostingEnquiryReply,
  sendHostingQuote,
  updateHostingEnquiryStatus,
} from "@/lib/support/actions";
import { HOSTING_ENQUIRY_SUBJECT, supportTicketTransitions } from "@/lib/support/constants";

export const metadata: Metadata = {
  title: "Administration | COSMAS TECH",
  description: "Review customer, order and Mikhmon provisioning activity.",
};

export const instant = false;

const hostingEnquiriesPerPage = 8;

function formatDate(date: Date) {
  return date.toLocaleDateString("en", { month: "short", day: "numeric", year: "numeric" });
}

function formatQuoteExpiry(date: Date) {
  return date.toLocaleDateString("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

function formatStatus(status: string) {
  return status.replace(/_/g, " ").toLowerCase();
}

export default async function AdminPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string | string[] }>;
}) {
  const params = await searchParams;
  const pageParam = Array.isArray(params.page) ? params.page[0] : params.page;
  const requestedPage = pageParam && /^\d+$/.test(pageParam) ? Number(pageParam) : 1;
  const safeRequestedPage =
    Number.isSafeInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;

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

  const [
    customerCount,
    draftOrderCount,
    pendingPaymentCount,
    provisioningQueueCount,
    openHostingEnquiryCount,
    totalHostingEnquiryCount,
    recentOrders,
    recentJobs,
  ] = await Promise.all([
    prisma.user.count({ where: { role: UserRole.CUSTOMER } }),
    prisma.order.count({
      where: { status: OrderStatus.DRAFT },
    }),
    prisma.payment.count({ where: { status: PaymentStatus.PENDING } }),
    prisma.mikhmonInstance.count({
      where: {
        status: {
          in: [MikhmonStatus.PENDING, MikhmonStatus.PROVISIONING, MikhmonStatus.FAILED],
        },
      },
    }),
    prisma.supportTicket.count({
      where: {
        subject: HOSTING_ENQUIRY_SUBJECT,
        status: {
          in: [SupportStatus.OPEN, SupportStatus.ASSIGNED, SupportStatus.WAITING_ON_CUSTOMER],
        },
      },
    }),
    prisma.supportTicket.count({
      where: { subject: HOSTING_ENQUIRY_SUBJECT },
    }),
    prisma.order.findMany({
      orderBy: { createdAt: "desc" },
      take: 6,
      select: {
        orderNumber: true,
        status: true,
        currency: true,
        totalAmount: true,
        createdAt: true,
        user: { select: { email: true } },
        items: { select: { name: true } },
      },
    }),
    prisma.provisioningJob.findMany({
      orderBy: { createdAt: "desc" },
      take: 6,
      select: {
        id: true,
        operation: true,
        status: true,
        createdAt: true,
        error: true,
        instance: {
          select: {
            status: true,
            user: { select: { email: true } },
            subdomain: { select: { hostname: true } },
          },
        },
      },
    }),
  ]);

  const hostingEnquiryPageCount = Math.max(
    1,
    Math.ceil(totalHostingEnquiryCount / hostingEnquiriesPerPage),
  );
  const currentHostingEnquiryPage = Math.min(safeRequestedPage, hostingEnquiryPageCount);
  const hostingEnquiries = await prisma.supportTicket.findMany({
    where: { subject: HOSTING_ENQUIRY_SUBJECT },
    orderBy: [{ createdAt: "desc" }, { id: "desc" }],
    skip: (currentHostingEnquiryPage - 1) * hostingEnquiriesPerPage,
    take: hostingEnquiriesPerPage,
    select: {
      id: true,
      userId: true,
      subject: true,
      status: true,
      createdAt: true,
      user: {
        select: {
          email: true,
          profile: { select: { firstName: true, lastName: true, companyName: true } },
        },
      },
      messages: {
        where: { internal: false },
        orderBy: { createdAt: "desc" },
        take: 20,
        select: { id: true, authorId: true, body: true, createdAt: true },
      },
      hostingQuotes: {
        orderBy: { createdAt: "desc" },
        take: 5,
        select: {
          id: true,
          description: true,
          amount: true,
          currency: true,
          billingType: true,
          status: true,
          expiresAt: true,
          createdAt: true,
          order: { select: { orderNumber: true, status: true } },
        },
      },
    },
  });

  const metrics = [
    { label: "Customers", value: customerCount, icon: Users },
    { label: "Draft orders to review", value: draftOrderCount, icon: ClipboardCheck },
    { label: "Payments pending", value: pendingPaymentCount, icon: CreditCard },
    { label: "Instances in queue", value: provisioningQueueCount, icon: Activity },
    { label: "Open hosting enquiries", value: openHostingEnquiryCount, icon: MessageSquare },
  ];

  return (
    <PageShell>
      <section className="px-5 py-14 sm:px-8 sm:py-18">
        <div className="mx-auto max-w-7xl">
          <div className="border-b border-white/[0.08] pb-8">
            <div className="mb-4 text-[10px] font-semibold uppercase tracking-[0.23em] text-blue-400">Administration</div>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Operations overview</h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">
              Review customer activity and hosting enquiries. Provisioning activity below remains informational.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
            {metrics.map((metric) => (
              <article key={metric.label} className="rounded-2xl border border-white/[0.08] bg-[#111722] p-5 sm:p-6">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-400">{metric.label}</span>
                  <metric.icon className="text-blue-300" size={19} />
                </div>
                <div className="mt-4 text-3xl font-semibold">{metric.value}</div>
              </article>
            ))}
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <section className="rounded-3xl border border-white/[0.08] bg-[#111722] p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-semibold">Recent orders</h2>
                  <p className="mt-1 text-sm text-slate-500">Newest customer orders and their current status.</p>
                </div>
                <div className="flex flex-wrap items-center gap-4">
                  <Link
                    href="/admin/orders"
                    className="text-xs font-semibold text-blue-300 transition hover:text-blue-200"
                  >
                    Review draft orders
                  </Link>
                  <Link
                    href="/admin/payments"
                    className="text-xs font-semibold text-blue-300 transition hover:text-blue-200"
                  >
                    Review cash payments
                  </Link>
                </div>
              </div>
              {recentOrders.length ? (
                <div className="mt-6 divide-y divide-white/[0.07]">
                  {recentOrders.map((order) => (
                    <article key={order.orderNumber} className="py-4">
                      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                        <div>
                          <h3 className="font-medium">{order.orderNumber}</h3>
                          <p className="mt-1 break-all text-xs text-slate-500">{order.user.email} · {formatDate(order.createdAt)}</p>
                          {order.items.map((item, index) => (
                            <p key={`${order.orderNumber}-${index}`} className="mt-1 text-xs text-slate-400">{item.name}</p>
                          ))}
                        </div>
                        <div className="flex items-center justify-between gap-4 sm:justify-end">
                          <span className="text-sm text-slate-300">{order.currency} {order.totalAmount.toFixed(2)}</span>
                          <StatusPill status={order.status} />
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <p className="mt-6 rounded-2xl border border-dashed border-white/10 px-5 py-8 text-center text-sm text-slate-500">
                  No customer orders have been recorded.
                </p>
              )}
            </section>

            <section className="rounded-3xl border border-white/[0.08] bg-[#111722] p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-semibold">Mikhmon provisioning activity</h2>
                  <p className="mt-1 text-sm text-slate-500">Recent jobs and associated customer environments.</p>
                </div>
                <Activity className="text-blue-300" size={21} />
              </div>
              {recentJobs.length ? (
                <div className="mt-6 space-y-3">
                  {recentJobs.map((job) => (
                    <article key={job.id} className="rounded-2xl border border-white/[0.07] bg-[#0b1018] p-4">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <h3 className="text-sm font-medium">{job.operation.replace(/_/g, " ")}</h3>
                          <p className="mt-1 break-all text-xs text-slate-500">{job.instance.subdomain.hostname} · {job.instance.user.email}</p>
                        </div>
                        <StatusPill status={job.status} />
                      </div>
                      <p className="mt-3 text-xs text-slate-500">{formatDate(job.createdAt)} · Instance {job.instance.status.toLowerCase()}</p>
                      {job.error && <p className="mt-2 text-xs text-red-300">This job reported an error. Review the protected server logs for diagnostic details.</p>}
                    </article>
                  ))}
                </div>
              ) : (
                <p className="mt-6 rounded-2xl border border-dashed border-white/10 px-5 py-8 text-center text-sm leading-6 text-slate-500">
                  No provisioning jobs yet. This overview does not create jobs or make changes to hosting infrastructure.
                </p>
              )}
            </section>
          </div>

          <section className="mt-6 rounded-3xl border border-white/[0.08] bg-[#111722] p-6 sm:p-8">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold">Mikhmon hosting enquiries</h2>
                <p className="mt-1 text-sm text-slate-500">Review customer requirements and update each enquiry status.</p>
              </div>
              <MessageSquare className="text-blue-300" size={21} />
            </div>
            {hostingEnquiries.length ? (
              <div className="mt-6 space-y-4">
                {hostingEnquiries.map((enquiry) => {
                  const profile = enquiry.user.profile;
                  const customerName = profile
                    ? `${profile.firstName} ${profile.lastName}`
                    : enquiry.user.email;
                  const nextStatuses = supportTicketTransitions[enquiry.status];
                  const messages = [...enquiry.messages].reverse();
                  const canReply =
                    enquiry.status !== SupportStatus.RESOLVED &&
                    enquiry.status !== SupportStatus.CLOSED;
                  const hasAcceptedQuote = enquiry.hostingQuotes.some(
                    (quote) => quote.status === HostingQuoteStatus.ACCEPTED,
                  );

                  return (
                    <article key={enquiry.id} className="rounded-2xl border border-white/[0.07] bg-[#0b1018] p-5 sm:p-6">
                      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-3">
                            <h3 className="font-semibold">{customerName}</h3>
                            <StatusPill status={enquiry.status} />
                          </div>
                          <a href={`mailto:${enquiry.user.email}?subject=${encodeURIComponent(`COSMAS TECH ${enquiry.subject}`)}`} className="mt-2 inline-block break-all text-xs text-blue-300 hover:text-blue-200">
                            {enquiry.user.email}
                          </a>
                          {profile?.companyName && <p className="mt-1 text-xs text-slate-500">{profile.companyName}</p>}
                          <p className="mt-2 text-xs text-slate-500">Received {formatDate(enquiry.createdAt)}</p>
                        </div>
                        {nextStatuses.length > 0 && (
                          <form action={updateHostingEnquiryStatus} className="flex flex-col gap-2 sm:min-w-56">
                            <input type="hidden" name="ticketId" value={enquiry.id} />
                            <label htmlFor={`status-${enquiry.id}`} className="text-xs text-slate-500">Set review status</label>
                            <select
                              id={`status-${enquiry.id}`}
                              name="status"
                              defaultValue={nextStatuses[0]}
                              className="rounded-xl border border-white/10 bg-[#111722] px-3 py-2.5 text-xs text-white outline-none focus:border-blue-400"
                            >
                              {nextStatuses.map((status) => <option key={status} value={status}>{formatStatus(status)}</option>)}
                            </select>
                            <button type="submit" className="rounded-xl bg-blue-500 px-4 py-2.5 text-xs font-semibold transition hover:bg-blue-400">
                              Update status
                            </button>
                          </form>
                        )}
                      </div>
                      {messages.length > 0 && (
                        <div className="mt-5 space-y-3 border-t border-white/[0.07] pt-4">
                          {messages.map((message) => (
                            <div key={message.id} className="rounded-xl border border-white/[0.06] bg-[#111722] p-4">
                              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
                                <span>{message.authorId === enquiry.userId ? customerName : "COSMAS TECH support"}</span>
                                <span>{formatDate(message.createdAt)}</span>
                              </div>
                              <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-6 text-slate-300">{message.body}</p>
                            </div>
                          ))}
                        </div>
                      )}
                      {enquiry.hostingQuotes.length > 0 && (
                        <div className="mt-4 space-y-3 border-t border-white/[0.07] pt-4">
                          <h4 className="text-xs font-semibold uppercase tracking-wide text-slate-400">Formal quotes</h4>
                          {enquiry.hostingQuotes.map((quote) => (
                            <div key={quote.id} className="rounded-xl border border-white/[0.06] bg-[#111722] p-4">
                              <div className="flex flex-wrap items-center justify-between gap-3">
                                <StatusPill
                                  status={
                                    quote.status === HostingQuoteStatus.SENT &&
                                    quote.expiresAt !== null &&
                                    quote.expiresAt <= new Date()
                                      ? HostingQuoteStatus.EXPIRED
                                      : quote.status
                                  }
                                />
                                <span className="text-sm font-semibold text-slate-200">
                                  {quote.currency} {quote.amount.toFixed(2)}
                                  {quote.billingType === HostingQuoteBilling.MONTHLY ? " / month" : " one-time"}
                                </span>
                              </div>
                              <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-6 text-slate-300">{quote.description}</p>
                              <p className="mt-2 text-xs text-slate-500">
                                Sent {formatDate(quote.createdAt)}
                                {quote.expiresAt ? ` · Expires ${formatQuoteExpiry(quote.expiresAt)}` : ""}
                              </p>
                              {quote.order && (
                                <p className="mt-2 text-xs text-slate-400">
                                  Draft order {quote.order.orderNumber} · {formatStatus(quote.order.status)}
                                </p>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                      {canReply && (
                        <form action={sendAdminHostingEnquiryReply} className="mt-4 border-t border-white/[0.07] pt-4">
                          <input type="hidden" name="ticketId" value={enquiry.id} />
                          <label htmlFor={`admin-reply-${enquiry.id}`} className="text-xs font-medium text-slate-400">
                            Public reply or manual quote
                          </label>
                          <textarea
                            id={`admin-reply-${enquiry.id}`}
                            name="body"
                            required
                            maxLength={2000}
                            rows={3}
                            className="mt-2 w-full resize-y rounded-xl border border-white/10 bg-[#111722] px-4 py-3 text-sm text-white outline-none transition focus:border-blue-400"
                            placeholder="Write a reply visible to the customer. This will not create an order or charge."
                          />
                          <button type="submit" className="mt-3 rounded-xl bg-blue-500 px-4 py-2.5 text-xs font-semibold transition hover:bg-blue-400">
                            Send reply
                          </button>
                        </form>
                      )}
                      {canReply && !hasAcceptedQuote && (
                        <form action={sendHostingQuote} className="mt-4 rounded-xl border border-blue-400/15 bg-blue-500/[0.04] p-4">
                          <input type="hidden" name="ticketId" value={enquiry.id} />
                          <h4 className="text-sm font-semibold">Create a formal quote</h4>
                          <p className="mt-1 text-xs leading-5 text-slate-500">
                            Acceptance creates a draft order for admin review only. No payment, subscription, or provisioning starts.
                          </p>
                          <label htmlFor={`quote-description-${enquiry.id}`} className="mt-4 block text-xs font-medium text-slate-400">
                            Scope and terms
                          </label>
                          <textarea
                            id={`quote-description-${enquiry.id}`}
                            name="description"
                            required
                            minLength={10}
                            maxLength={1500}
                            rows={3}
                            className="mt-2 w-full resize-y rounded-xl border border-white/10 bg-[#0b1018] px-4 py-3 text-sm text-white outline-none transition focus:border-blue-400"
                            placeholder="Describe the work and what this price covers."
                          />
                          <div className="mt-3 grid gap-3 sm:grid-cols-3">
                            <label className="text-xs font-medium text-slate-400">
                              Amount
                              <input
                                name="amount"
                                type="number"
                                min="0.01"
                                max="9999999999.99"
                                step="0.01"
                                required
                                className="mt-2 w-full rounded-xl border border-white/10 bg-[#0b1018] px-3 py-2.5 text-sm text-white outline-none focus:border-blue-400"
                              />
                            </label>
                            <label className="text-xs font-medium text-slate-400">
                              Currency
                              <input
                                name="currency"
                                type="text"
                                defaultValue="USD"
                                minLength={3}
                                maxLength={3}
                                required
                                className="mt-2 w-full rounded-xl border border-white/10 bg-[#0b1018] px-3 py-2.5 text-sm uppercase text-white outline-none focus:border-blue-400"
                              />
                            </label>
                            <label className="text-xs font-medium text-slate-400">
                              Billing
                              <select
                                name="billingType"
                                defaultValue={HostingQuoteBilling.ONE_TIME}
                                className="mt-2 w-full rounded-xl border border-white/10 bg-[#0b1018] px-3 py-2.5 text-sm text-white outline-none focus:border-blue-400"
                              >
                                <option value={HostingQuoteBilling.ONE_TIME}>One-time</option>
                                <option value={HostingQuoteBilling.MONTHLY}>Monthly recurring</option>
                              </select>
                            </label>
                          </div>
                          <label className="mt-3 block text-xs font-medium text-slate-400">
                            Optional expiry date
                            <input
                              name="expiresAt"
                              type="date"
                              className="mt-2 block w-full rounded-xl border border-white/10 bg-[#0b1018] px-3 py-2.5 text-sm text-white outline-none focus:border-blue-400 sm:max-w-xs"
                            />
                          </label>
                          <button type="submit" className="mt-4 rounded-xl bg-blue-500 px-4 py-2.5 text-xs font-semibold transition hover:bg-blue-400">
                            Send quote
                          </button>
                        </form>
                      )}
                    </article>
                  );
                })}
              </div>
            ) : (
              <p className="mt-6 rounded-2xl border border-dashed border-white/10 px-5 py-8 text-center text-sm text-slate-500">
                No Mikhmon hosting enquiries have been submitted.
              </p>
            )}
            <div className="mt-6 flex flex-col gap-3 border-t border-white/[0.07] pt-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
              <p>
                Showing{" "}
                {totalHostingEnquiryCount === 0
                  ? 0
                  : (currentHostingEnquiryPage - 1) * hostingEnquiriesPerPage + 1}
                {"–"}
                {Math.min(
                  currentHostingEnquiryPage * hostingEnquiriesPerPage,
                  totalHostingEnquiryCount,
                )}{" "}
                of {totalHostingEnquiryCount} enquiries
              </p>
              <nav aria-label="Hosting enquiry pages" className="flex items-center gap-4">
                {currentHostingEnquiryPage > 1 && (
                  <Link
                    href={`/admin?page=${currentHostingEnquiryPage - 1}`}
                    className="font-medium text-blue-300 hover:text-blue-200"
                  >
                    Previous
                  </Link>
                )}
                <span>
                  Page {currentHostingEnquiryPage} of {hostingEnquiryPageCount}
                </span>
                {currentHostingEnquiryPage < hostingEnquiryPageCount && (
                  <Link
                    href={`/admin?page=${currentHostingEnquiryPage + 1}`}
                    className="font-medium text-blue-300 hover:text-blue-200"
                  >
                    Next
                  </Link>
                )}
              </nav>
            </div>
          </section>

          <div className="mt-6 rounded-2xl border border-amber-400/15 bg-amber-400/[0.04] px-5 py-4 text-xs leading-6 text-amber-100/75">
            Enquiry statuses and administrator changes are recorded in the database. Demo prices are not used for orders; payment review and infrastructure provisioning remain separate steps.
          </div>
        </div>
      </section>
    </PageShell>
  );
}
