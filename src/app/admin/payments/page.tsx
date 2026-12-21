import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft, Banknote } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { AccountStatus, PaymentStatus, UserRole } from "@/generated/prisma/enums";
import { auth } from "@/lib/auth/config";
import { prisma } from "@/lib/database/prisma";
import { reviewCashPayment } from "@/lib/payments/actions";
import { CASH_PAYMENT_METHOD } from "@/lib/payments/constants";

export const metadata: Metadata = {
  title: "Cash payment review | COSMAS TECH",
  description: "Verify or reject customer-reported cash payments.",
};

export const instant = false;

const paymentsPerPage = 10;

function formatDate(date: Date) {
  return date.toLocaleString("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export default async function AdminPaymentsPage({
  searchParams,
}: {
  searchParams: Promise<{
    page?: string | string[];
    updated?: string | string[];
  }>;
}) {
  const params = await searchParams;
  const pageParam = Array.isArray(params.page) ? params.page[0] : params.page;
  const requestedPage = pageParam && /^\d+$/.test(pageParam) ? Number(pageParam) : 1;
  const safeRequestedPage =
    Number.isSafeInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;
  const updatedParam = Array.isArray(params.updated) ? params.updated[0] : params.updated;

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

  const pendingCashPaymentCount = await prisma.payment.count({
    where: { method: CASH_PAYMENT_METHOD, status: PaymentStatus.PENDING },
  });
  const pageCount = Math.max(1, Math.ceil(pendingCashPaymentCount / paymentsPerPage));
  const currentPage = Math.min(safeRequestedPage, pageCount);
  const payments = await prisma.payment.findMany({
    where: { method: CASH_PAYMENT_METHOD, status: PaymentStatus.PENDING },
    orderBy: [{ createdAt: "asc" }, { id: "asc" }],
    skip: (currentPage - 1) * paymentsPerPage,
    take: paymentsPerPage,
    select: {
      id: true,
      paymentReference: true,
      amount: true,
      currency: true,
      createdAt: true,
      user: {
        select: {
          email: true,
          profile: { select: { firstName: true, lastName: true, companyName: true } },
        },
      },
      order: {
        select: {
          orderNumber: true,
          status: true,
          hostingQuote: { select: { description: true, billingType: true } },
          items: { select: { name: true, quantity: true } },
        },
      },
    },
  });

  const notice =
    updatedParam === "verified"
      ? "Cash receipt confirmed and the order marked paid. No hosting was provisioned."
      : updatedParam === "rejected"
        ? "Cash claim rejected. The customer can submit another claim after handing over cash."
        : null;

  return (
    <PageShell>
      <section className="px-5 py-14 sm:px-8 sm:py-18">
        <div className="mx-auto max-w-5xl">
          <Link
            href="/admin"
            className="inline-flex items-center gap-2 text-sm text-blue-300 transition hover:text-blue-200"
          >
            <ArrowLeft size={16} />
            Administration
          </Link>

          <div className="mt-7 border-b border-white/[0.08] pb-8">
            <div className="mb-4 text-[10px] font-semibold uppercase tracking-[0.23em] text-blue-400">
              Payment review
            </div>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Cash payment claims
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">
              Confirm cash only after it has physically been received. Verification marks the order
              paid, but does not start hosting or provisioning.
            </p>
          </div>

          {notice && (
            <div
              role="status"
              className="mt-6 rounded-2xl border border-emerald-400/15 bg-emerald-400/[0.04] px-5 py-4 text-sm leading-6 text-emerald-100/80"
            >
              {notice}
            </div>
          )}

          <div className="mt-6 flex items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#111722] px-5 py-4">
            <div className="flex items-center gap-3">
              <Banknote className="text-blue-300" size={20} />
              <span className="text-sm text-slate-300">Cash claims awaiting confirmation</span>
            </div>
            <span className="text-2xl font-semibold">{pendingCashPaymentCount}</span>
          </div>

          {payments.length ? (
            <div className="mt-6 space-y-4">
              {payments.map((payment) => {
                const profile = payment.user.profile;
                const customerName = profile
                  ? `${profile.firstName} ${profile.lastName}`
                  : payment.user.email;

                return (
                  <article
                    key={payment.id}
                    className="rounded-3xl border border-white/[0.08] bg-[#111722] p-6 sm:p-8"
                  >
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                      <div className="min-w-0">
                        <h2 className="text-lg font-semibold">{payment.order.orderNumber}</h2>
                        <p className="mt-2 break-all text-xs text-slate-400">
                          {customerName} · {payment.user.email}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          Reported {formatDate(payment.createdAt)} · Ref {payment.paymentReference}
                        </p>
                      </div>
                      <p className="shrink-0 text-lg font-semibold text-slate-200">
                        {payment.currency} {payment.amount.toFixed(2)}
                      </p>
                    </div>

                    <div className="mt-5 space-y-2 border-t border-white/[0.07] pt-4">
                      {payment.order.items.map((item, index) => (
                        <p key={`${payment.id}-${index}`} className="text-sm text-slate-300">
                          {item.quantity} × {item.name}
                        </p>
                      ))}
                      {payment.order.hostingQuote && (
                        <p className="whitespace-pre-wrap pt-2 text-xs leading-5 text-slate-500">
                          Accepted quote ({payment.order.hostingQuote.billingType.toLowerCase()}):{" "}
                          {payment.order.hostingQuote.description}
                        </p>
                      )}
                    </div>

                    <div className="mt-6 grid gap-4 border-t border-white/[0.07] pt-5 md:grid-cols-[1fr_auto] md:items-end">
                      <form action={reviewCashPayment}>
                        <input type="hidden" name="paymentId" value={payment.id} />
                        <input type="hidden" name="decision" value="reject" />
                        <label className="block text-xs font-medium text-slate-400">
                          Reason if rejecting
                          <textarea
                            name="reason"
                            required
                            maxLength={500}
                            rows={2}
                            className="mt-2 w-full resize-y rounded-xl border border-white/10 bg-[#0b1018] px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-blue-400"
                            placeholder="Explain what needs to be corrected."
                          />
                        </label>
                        <button
                          type="submit"
                          className="mt-3 rounded-xl border border-red-400/20 px-4 py-3 text-sm font-semibold text-red-200 transition hover:bg-red-400/[0.07]"
                        >
                          Reject claim
                        </button>
                      </form>
                      <form action={reviewCashPayment}>
                        <input type="hidden" name="paymentId" value={payment.id} />
                        <input type="hidden" name="decision" value="verify" />
                        <input type="hidden" name="reason" value="" />
                        <button
                          type="submit"
                          className="w-full rounded-xl bg-emerald-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-400 md:w-auto"
                        >
                          Confirm cash received
                        </button>
                      </form>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <p className="mt-6 rounded-2xl border border-dashed border-white/10 px-5 py-10 text-center text-sm text-slate-500">
              No cash payment claims are waiting for review.
            </p>
          )}

          <div className="mt-6 flex items-center justify-between gap-4 text-xs text-slate-500">
            <span>
              Showing{" "}
              {pendingCashPaymentCount === 0 ? 0 : (currentPage - 1) * paymentsPerPage + 1}
              {"–"}
              {Math.min(currentPage * paymentsPerPage, pendingCashPaymentCount)} of{" "}
              {pendingCashPaymentCount}
            </span>
            <nav aria-label="Cash payment pages" className="flex items-center gap-4">
              {currentPage > 1 && (
                <Link
                  href={`/admin/payments?page=${currentPage - 1}`}
                  className="font-medium text-blue-300 hover:text-blue-200"
                >
                  Previous
                </Link>
              )}
              <span>
                Page {currentPage} of {pageCount}
              </span>
              {currentPage < pageCount && (
                <Link
                  href={`/admin/payments?page=${currentPage + 1}`}
                  className="font-medium text-blue-300 hover:text-blue-200"
                >
                  Next
                </Link>
              )}
            </nav>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
