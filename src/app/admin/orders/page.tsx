import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft, ClipboardCheck } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { StatusPill } from "@/components/dashboard/status-pill";
import { AccountStatus, OrderStatus, UserRole } from "@/generated/prisma/enums";
import { auth } from "@/lib/auth/config";
import { prisma } from "@/lib/database/prisma";
import { reviewDraftOrder } from "@/lib/orders/actions";

export const metadata: Metadata = {
  title: "Draft order review | COSMAS TECH",
  description: "Review hosting orders accepted from customer quotes.",
};

export const instant = false;

const ordersPerPage = 10;

function formatDate(date: Date) {
  return date.toLocaleDateString("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default async function AdminOrdersPage({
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

  const draftOrderCount = await prisma.order.count({
    where: { status: OrderStatus.DRAFT },
  });
  const pageCount = Math.max(1, Math.ceil(draftOrderCount / ordersPerPage));
  const currentPage = Math.min(safeRequestedPage, pageCount);
  const draftOrders = await prisma.order.findMany({
    where: { status: OrderStatus.DRAFT },
    orderBy: [{ createdAt: "desc" }, { id: "desc" }],
    skip: (currentPage - 1) * ordersPerPage,
    take: ordersPerPage,
    select: {
      id: true,
      orderNumber: true,
      currency: true,
      totalAmount: true,
      createdAt: true,
      user: {
        select: {
          email: true,
          profile: { select: { firstName: true, lastName: true, companyName: true } },
        },
      },
      items: {
        select: { name: true, quantity: true, unitAmount: true, totalAmount: true },
      },
      hostingQuote: {
        select: { description: true, billingType: true },
      },
    },
  });

  const notice =
    updatedParam === "approved"
      ? "Order approved for follow-up. No payment or provisioning was started."
      : updatedParam === "cancelled"
        ? "Draft order cancelled."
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
              Order review
            </div>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Draft hosting orders
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">
              Review orders created when customers accepted a quote. Approval marks an order as
              pending follow-up; it does not request payment or start hosting.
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
              <ClipboardCheck className="text-blue-300" size={20} />
              <span className="text-sm text-slate-300">Draft orders awaiting review</span>
            </div>
            <span className="text-2xl font-semibold">{draftOrderCount}</span>
          </div>

          {draftOrders.length ? (
            <div className="mt-6 space-y-4">
              {draftOrders.map((order) => {
                const profile = order.user.profile;
                const customerName = profile
                  ? `${profile.firstName} ${profile.lastName}`
                  : order.user.email;

                return (
                  <article
                    key={order.id}
                    className="rounded-3xl border border-white/[0.08] bg-[#111722] p-6 sm:p-8"
                  >
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-3">
                          <h2 className="text-lg font-semibold">{order.orderNumber}</h2>
                          <StatusPill status={OrderStatus.DRAFT} />
                        </div>
                        <p className="mt-2 break-all text-xs text-slate-500">
                          {customerName} · {order.user.email} · {formatDate(order.createdAt)}
                        </p>
                        {profile?.companyName && (
                          <p className="mt-1 text-xs text-slate-500">{profile.companyName}</p>
                        )}
                      </div>
                      <p className="shrink-0 text-lg font-semibold text-slate-200">
                        {order.currency} {order.totalAmount.toFixed(2)}
                      </p>
                    </div>

                    {order.hostingQuote && (
                      <div className="mt-5 rounded-2xl border border-blue-400/10 bg-blue-500/[0.04] p-4">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-blue-300">
                          Accepted quote · {order.hostingQuote.billingType.toLowerCase()}
                        </p>
                        <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-slate-300">
                          {order.hostingQuote.description}
                        </p>
                      </div>
                    )}

                    <div className="mt-5 space-y-2 border-t border-white/[0.07] pt-4">
                      {order.items.map((item, index) => (
                        <div
                          key={`${order.id}-${index}`}
                          className="flex flex-col justify-between gap-1 text-sm sm:flex-row sm:items-center"
                        >
                          <span className="text-slate-300">
                            {item.quantity} × {item.name}
                          </span>
                          <span className="text-slate-400">
                            {order.currency} {item.totalAmount.toFixed(2)}
                          </span>
                        </div>
                      ))}
                    </div>

                    <form
                      action={reviewDraftOrder}
                      className="mt-6 flex flex-col gap-3 border-t border-white/[0.07] pt-5 sm:flex-row sm:justify-end"
                    >
                      <input type="hidden" name="orderId" value={order.id} />
                      <button
                        type="submit"
                        name="decision"
                        value="cancel"
                        className="rounded-xl border border-red-400/20 px-4 py-3 text-sm font-semibold text-red-200 transition hover:bg-red-400/[0.07]"
                      >
                        Cancel draft
                      </button>
                      <button
                        type="submit"
                        name="decision"
                        value="approve"
                        className="rounded-xl bg-blue-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-400"
                      >
                        Approve for follow-up
                      </button>
                    </form>
                  </article>
                );
              })}
            </div>
          ) : (
            <p className="mt-6 rounded-2xl border border-dashed border-white/10 px-5 py-10 text-center text-sm text-slate-500">
              No draft orders are waiting for review.
            </p>
          )}

          <div className="mt-6 flex items-center justify-between gap-4 text-xs text-slate-500">
            <span>
              Showing{" "}
              {draftOrderCount === 0 ? 0 : (currentPage - 1) * ordersPerPage + 1}
              {"–"}
              {Math.min(currentPage * ordersPerPage, draftOrderCount)} of {draftOrderCount}
            </span>
            <nav aria-label="Draft order pages" className="flex items-center gap-4">
              {currentPage > 1 && (
                <Link
                  href={`/admin/orders?page=${currentPage - 1}`}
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
                  href={`/admin/orders?page=${currentPage + 1}`}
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
