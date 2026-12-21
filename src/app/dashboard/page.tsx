import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowRight, Boxes, ClipboardList, CreditCard, MessageSquare, Server } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { StatusPill } from "@/components/dashboard/status-pill";
import { auth } from "@/lib/auth/config";
import { prisma } from "@/lib/database/prisma";
import {
  HostingQuoteBilling,
  HostingQuoteStatus,
  OrderStatus,
  PaymentStatus,
  SupportStatus,
} from "@/generated/prisma/enums";
import { submitCashPaymentClaim } from "@/lib/payments/actions";
import { CASH_PAYMENT_METHOD } from "@/lib/payments/constants";
import {
  acceptHostingQuote,
  declineHostingQuote,
  sendCustomerHostingEnquiryReply,
} from "@/lib/support/actions";
import { HOSTING_ENQUIRY_SUBJECT } from "@/lib/support/constants";

export const metadata: Metadata = {
  title: "Customer dashboard | COSMAS TECH",
  description: "Review your COSMAS TECH account, orders and hosted services.",
};

export const instant = false;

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

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/login");
  }

  const customer = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: {
      status: true,
      profile: {
        select: {
          firstName: true,
          lastName: true,
          companyName: true,
        },
      },
      _count: {
        select: {
          orders: true,
          subscriptions: true,
          mikhmonInstances: true,
          supportTickets: true,
        },
      },
      orders: {
        orderBy: { createdAt: "desc" },
        take: 5,
        select: {
          id: true,
          orderNumber: true,
          status: true,
          currency: true,
          totalAmount: true,
          createdAt: true,
          items: { select: { name: true } },
          hostingQuote: { select: { id: true } },
          payments: {
            orderBy: { createdAt: "desc" },
            take: 1,
            select: {
              paymentReference: true,
              method: true,
              status: true,
              rejectedReason: true,
            },
          },
        },
      },
      subscriptions: {
        orderBy: { createdAt: "desc" },
        take: 4,
        select: {
          id: true,
          status: true,
          currentPeriodEnd: true,
          plan: {
            select: {
              name: true,
              service: { select: { name: true } },
            },
          },
        },
      },
      mikhmonInstances: {
        orderBy: { createdAt: "desc" },
        take: 4,
        select: {
          id: true,
          status: true,
          version: true,
          subdomain: { select: { hostname: true } },
        },
      },
      supportTickets: {
        orderBy: { createdAt: "desc" },
        take: 4,
        select: {
          id: true,
          subject: true,
          status: true,
          createdAt: true,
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
      },
    },
  });

  if (!customer) {
    redirect("/login");
  }
  if (["DISABLED", "SUSPENDED"].includes(customer.status)) {
    redirect("/login");
  }

  const displayName = customer.profile
    ? `${customer.profile.firstName} ${customer.profile.lastName}`
    : session.user.name ?? session.user.email ?? "Customer";

  const metrics = [
    { label: "Orders", value: customer._count.orders, icon: ClipboardList },
    { label: "Subscriptions", value: customer._count.subscriptions, icon: CreditCard },
    { label: "Mikhmon instances", value: customer._count.mikhmonInstances, icon: Server },
    { label: "Support requests", value: customer._count.supportTickets, icon: MessageSquare },
  ];

  return (
    <PageShell>
      <section className="px-5 py-14 sm:px-8 sm:py-18">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-8 sm:flex-row sm:items-end">
            <div>
              <div className="mb-4 text-[10px] font-semibold uppercase tracking-[0.23em] text-blue-400">Customer workspace</div>
              <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Welcome, {displayName}</h1>
              {customer.profile?.companyName && <p className="mt-2 text-sm text-slate-400">{customer.profile.companyName}</p>}
            </div>
            <StatusPill status={customer.status} />
          </div>

          {customer.status === "PENDING_VERIFICATION" && (
            <div className="mt-6 rounded-2xl border border-amber-400/20 bg-amber-400/[0.05] px-5 py-4 text-sm leading-6 text-amber-100/80">
              Your account is pending verification. Contact support if you need help with account access.
            </div>
          )}

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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

          <div className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <section className="rounded-3xl border border-white/[0.08] bg-[#111722] p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-semibold">Recent orders</h2>
                  <p className="mt-1 text-sm text-slate-500">The latest activity on your account.</p>
                </div>
                <ClipboardList className="text-blue-300" size={21} />
              </div>
              {customer.orders.length ? (
                <div className="mt-6 divide-y divide-white/[0.07]">
                  {customer.orders.map((order) => {
                    const latestPayment = order.payments[0];
                    const hasOpenCashClaim =
                      latestPayment?.method === CASH_PAYMENT_METHOD &&
                      (latestPayment.status === PaymentStatus.PENDING ||
                        latestPayment.status === PaymentStatus.VERIFIED);
                    const canReportCash =
                      order.hostingQuote &&
                      order.status === OrderStatus.PENDING &&
                      !hasOpenCashClaim;

                    return (
                      <div key={order.orderNumber} className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-start">
                        <div className="min-w-0">
                          <div className="font-medium">{order.orderNumber}</div>
                          <div className="mt-1 text-xs text-slate-500">{formatDate(order.createdAt)}</div>
                          {order.items.map((item, index) => (
                            <div key={`${order.orderNumber}-${index}`} className="mt-1 text-xs text-slate-400">{item.name}</div>
                          ))}
                          {order.hostingQuote && order.status === OrderStatus.PENDING && (
                            <p className="mt-2 text-xs leading-5 text-emerald-200/80">
                              Admin approved this quote order for follow-up. Cash is confirmed by an administrator only.
                            </p>
                          )}
                          {order.hostingQuote && order.status === OrderStatus.CANCELLED && (
                            <p className="mt-2 text-xs leading-5 text-slate-400">
                              This quote order was cancelled during admin review. Contact support if you need help.
                            </p>
                          )}
                          {latestPayment?.method === CASH_PAYMENT_METHOD && (
                            <p className="mt-2 text-xs leading-5 text-slate-300">
                              {latestPayment.status === PaymentStatus.PENDING
                                ? "Cash handover reported. Waiting for administrator confirmation."
                                : latestPayment.status === PaymentStatus.VERIFIED
                                  ? "Cash receipt confirmed by an administrator."
                                  : `Cash claim rejected${latestPayment.rejectedReason ? `: ${latestPayment.rejectedReason}` : "."}`}
                            </p>
                          )}
                          {canReportCash && (
                            <form action={submitCashPaymentClaim} className="mt-3">
                              <input type="hidden" name="orderId" value={order.id} />
                              <p className="mb-3 max-w-lg text-xs leading-5 text-slate-500">
                                Only report cash after you have handed it to COSMAS TECH. This submits a claim for manual confirmation; it does not initiate a payment.
                              </p>
                              <button
                                type="submit"
                                className="rounded-xl border border-blue-400/20 px-4 py-2.5 text-xs font-semibold text-blue-200 transition hover:bg-blue-400/[0.07]"
                              >
                                Report cash handed over
                              </button>
                            </form>
                          )}
                        </div>
                        <div className="flex items-center justify-between gap-4 sm:justify-end">
                          <span className="text-sm text-slate-300">{order.currency} {order.totalAmount.toFixed(2)}</span>
                          <StatusPill status={order.status} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="mt-6 rounded-2xl border border-dashed border-white/10 px-5 py-8 text-center">
                  <Boxes className="mx-auto text-slate-500" size={24} />
                  <p className="mt-3 text-sm font-medium">No orders yet</p>
                  <p className="mt-2 text-xs leading-5 text-slate-500">Contact us to discuss a service or hosting enquiry.</p>
                  <Link href="/contact" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-blue-300">
                    Start an enquiry <ArrowRight size={15} />
                  </Link>
                </div>
              )}
            </section>

            <section className="rounded-3xl border border-white/[0.08] bg-[#111722] p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-semibold">Subscriptions</h2>
                  <p className="mt-1 text-sm text-slate-500">Current and previous plans.</p>
                </div>
                <CreditCard className="text-blue-300" size={21} />
              </div>
              {customer.subscriptions.length ? (
                <div className="mt-6 space-y-3">
                  {customer.subscriptions.map((subscription) => (
                    <article key={subscription.id} className="rounded-2xl border border-white/[0.07] bg-[#0b1018] p-4">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <h3 className="text-sm font-semibold">{subscription.plan.name}</h3>
                          <p className="mt-1 text-xs text-slate-500">{subscription.plan.service.name}</p>
                        </div>
                        <StatusPill status={subscription.status} />
                      </div>
                      <p className="mt-3 text-xs text-slate-500">Current period ends {formatDate(subscription.currentPeriodEnd)}</p>
                    </article>
                  ))}
                </div>
              ) : (
                <p className="mt-6 rounded-2xl border border-dashed border-white/10 px-5 py-8 text-center text-sm text-slate-500">
                  No subscriptions are linked to your account.
                </p>
              )}
            </section>
          </div>

          <section className="mt-6 rounded-3xl border border-white/[0.08] bg-[#111722] p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-semibold">Mikhmon environments</h2>
                  <p className="mt-1 text-sm text-slate-500">Hosted instances associated with your account.</p>
                </div>
                <Server className="text-blue-300 sm:hidden" size={21} />
              </div>
              <Link href="/dashboard/hosting-request" className="inline-flex items-center gap-2 text-sm font-semibold text-blue-300">
                New hosting enquiry <ArrowRight size={15} />
              </Link>
            </div>
            {customer.mikhmonInstances.length ? (
              <div className="mt-6 grid gap-3 md:grid-cols-2">
                {customer.mikhmonInstances.map((instance) => (
                  <article key={instance.id} className="flex flex-col justify-between gap-4 rounded-2xl border border-white/[0.07] bg-[#0b1018] p-5 sm:flex-row sm:items-center">
                    <div>
                      <h3 className="font-medium">{instance.subdomain.hostname}</h3>
                      <p className="mt-1 text-xs text-slate-500">Mikhmon {instance.version}</p>
                    </div>
                    <StatusPill status={instance.status} />
                  </article>
                ))}
              </div>
            ) : (
              <div className="mt-6 flex flex-col justify-between gap-4 rounded-2xl border border-dashed border-white/10 px-5 py-6 sm:flex-row sm:items-center">
                <p className="text-sm leading-6 text-slate-400">No hosted environments are connected to your account.</p>
                <Link href="/mikhmon-hosting" className="inline-flex items-center gap-2 text-sm font-semibold text-blue-300">
                  Learn about hosting <ArrowRight size={15} />
                </Link>
              </div>
            )}
          </section>

          <section className="mt-6 rounded-3xl border border-white/[0.08] bg-[#111722] p-6 sm:p-8">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold">Support requests</h2>
                <p className="mt-1 text-sm text-slate-500">Your recent service and hosting enquiries.</p>
              </div>
              <MessageSquare className="text-blue-300" size={21} />
            </div>
            {customer.supportTickets.length ? (
              <div className="mt-6 divide-y divide-white/[0.07]">
                {customer.supportTickets.map((ticket) => {
                  const messages = [...ticket.messages].reverse();
                  const canReply =
                    ticket.subject === HOSTING_ENQUIRY_SUBJECT &&
                    ticket.status !== SupportStatus.RESOLVED &&
                    ticket.status !== SupportStatus.CLOSED;
                  return (
                    <article key={ticket.id} className="py-4">
                      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-3">
                            <h3 className="font-medium">{ticket.subject}</h3>
                            <StatusPill status={ticket.status} />
                          </div>
                          <p className="mt-2 text-xs text-slate-500">{formatDate(ticket.createdAt)}</p>
                        </div>
                      </div>
                      {messages.length > 0 && (
                        <div className="mt-4 space-y-3">
                          {messages.map((message) => (
                            <div key={message.id} className="rounded-xl border border-white/[0.06] bg-[#0b1018] p-4">
                              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
                                <span>{message.authorId === session.user.id ? "You" : "COSMAS TECH support"}</span>
                                <span>{formatDate(message.createdAt)}</span>
                              </div>
                              <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-6 text-slate-300">{message.body}</p>
                            </div>
                          ))}
                        </div>
                      )}
                      {ticket.hostingQuotes.length > 0 && (
                        <div className="mt-4 space-y-3">
                          {ticket.hostingQuotes.map((quote) => {
                            const hasExpired =
                              quote.status === HostingQuoteStatus.SENT &&
                              quote.expiresAt !== null &&
                              quote.expiresAt <= new Date();
                            const quoteStatus = hasExpired
                              ? HostingQuoteStatus.EXPIRED
                              : quote.status;
                            const canRespond =
                              quote.status === HostingQuoteStatus.SENT && !hasExpired;

                            return (
                              <article key={quote.id} className="rounded-xl border border-blue-400/15 bg-blue-500/[0.04] p-4">
                                <div className="flex flex-wrap items-center justify-between gap-3">
                                  <StatusPill status={quoteStatus} />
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
                                {quoteStatus === HostingQuoteStatus.EXPIRED && (
                                  <p className="mt-3 text-xs text-amber-200">This quote has expired. Contact support if you need a new quote.</p>
                                )}
                                {quote.order && (
                                  <p className="mt-3 text-xs text-slate-400">
                                    Draft order {quote.order.orderNumber} · {quote.order.status.replace(/_/g, " ").toLowerCase()}
                                  </p>
                                )}
                                {canRespond && (
                                  <>
                                    <p className="mt-3 text-xs text-slate-500">
                                      Acceptance creates a draft order for review; it does not start a subscription, charge, or provisioning.
                                    </p>
                                    <div className="mt-4 flex flex-wrap gap-3">
                                      <form action={acceptHostingQuote}>
                                        <input type="hidden" name="quoteId" value={quote.id} />
                                        <button type="submit" className="rounded-xl bg-blue-500 px-4 py-2.5 text-xs font-semibold transition hover:bg-blue-400">
                                          Accept quote
                                        </button>
                                      </form>
                                      <form action={declineHostingQuote}>
                                        <input type="hidden" name="quoteId" value={quote.id} />
                                        <button type="submit" className="rounded-xl border border-white/10 px-4 py-2.5 text-xs font-semibold text-slate-300 transition hover:border-white/20 hover:text-white">
                                          Decline
                                        </button>
                                      </form>
                                    </div>
                                  </>
                                )}
                              </article>
                            );
                          })}
                        </div>
                      )}
                      {canReply && (
                        <form action={sendCustomerHostingEnquiryReply} className="mt-4">
                          <input type="hidden" name="ticketId" value={ticket.id} />
                          <label htmlFor={`reply-${ticket.id}`} className="text-xs font-medium text-slate-400">Reply to support</label>
                          <textarea
                            id={`reply-${ticket.id}`}
                            name="body"
                            required
                            maxLength={2000}
                            rows={3}
                            className="mt-2 w-full resize-y rounded-xl border border-white/10 bg-[#0b1018] px-4 py-3 text-sm text-white outline-none transition focus:border-blue-400"
                            placeholder="Add details or ask a follow-up question. Do not include passwords or router credentials."
                          />
                          <button type="submit" className="mt-3 rounded-xl bg-blue-500 px-4 py-2.5 text-xs font-semibold transition hover:bg-blue-400">
                            Send reply
                          </button>
                        </form>
                      )}
                    </article>
                  );
                })}
              </div>
            ) : (
              <p className="mt-6 rounded-2xl border border-dashed border-white/10 px-5 py-8 text-center text-sm text-slate-500">
                No support requests have been submitted from this account.
              </p>
            )}
          </section>

          <div className="mt-6 flex flex-col justify-between gap-4 rounded-2xl border border-blue-400/15 bg-blue-500/[0.05] p-5 sm:flex-row sm:items-center sm:px-6">
            <div>
              <h2 className="font-semibold">Need help with your account?</h2>
              <p className="mt-1 text-sm text-slate-400">Our team can help with service questions and account access.</p>
            </div>
            <Link href="/contact" className="inline-flex items-center gap-2 text-sm font-semibold text-blue-300">
              Contact support <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
