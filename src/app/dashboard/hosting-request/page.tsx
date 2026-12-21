import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft, Send, ShieldCheck } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { auth } from "@/lib/auth/config";
import { prisma } from "@/lib/database/prisma";
import { submitHostingEnquiry } from "@/lib/support/actions";

export const metadata: Metadata = {
  title: "Mikhmon hosting enquiry | COSMAS TECH",
  description: "Submit a Mikhmon hosting enquiry for administrator review.",
};

export const instant = false;

export default async function HostingRequestPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; sent?: string }>;
}) {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/login");
  }

  const customer = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { status: true },
  });
  if (!customer || ["DISABLED", "SUSPENDED"].includes(customer.status)) {
    redirect("/login");
  }

  const params = await searchParams;

  return (
    <PageShell>
      <section className="px-5 py-14 sm:px-8 sm:py-18">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <Link href="/dashboard" className="inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-white">
              <ArrowLeft size={16} /> Back to dashboard
            </Link>
            <div className="mt-10 text-[10px] font-semibold uppercase tracking-[0.23em] text-blue-400">Hosting enquiry</div>
            <h1 className="mt-4 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">Tell us about your hotspot.</h1>
            <p className="mt-5 max-w-lg text-sm leading-7 text-slate-400">
              Share your current setup and what you need. An administrator will review your enquiry and confirm availability, scope and pricing with you.
            </p>
            <div className="mt-8 rounded-2xl border border-white/[0.08] bg-[#111722] p-5">
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 shrink-0 text-blue-300" size={19} />
                <p className="text-xs leading-6 text-slate-400">
                  This creates an enquiry for review only. It is not an order, does not charge a payment method and does not start provisioning. Never include passwords, private keys or router credentials.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-white/[0.08] bg-[#111722] p-6 sm:p-8 lg:p-10">
            {params.sent === "1" && (
              <div role="status" className="mb-6 rounded-2xl border border-emerald-400/20 bg-emerald-400/[0.06] px-4 py-3 text-sm leading-6 text-emerald-100">
                Your enquiry was sent for review. You can track its status from your customer dashboard.
              </div>
            )}
            {params.error === "invalid" && (
              <div role="alert" className="mb-6 rounded-2xl border border-red-400/20 bg-red-400/[0.06] px-4 py-3 text-sm leading-6 text-red-100">
                Check the form fields and submit again. Descriptions must be between 10 and 2,000 characters.
              </div>
            )}
            <form action={submitHostingEnquiry} className="grid gap-5 sm:grid-cols-2">
              <label className="block text-xs font-medium text-slate-400">
                Number of MikroTik routers
                <input name="routerCount" type="number" min="1" max="1000" required className="mt-2 w-full rounded-xl border border-white/10 bg-[#0b1018] px-4 py-3.5 text-sm text-white outline-none transition focus:border-blue-400" />
              </label>
              <label className="block text-xs font-medium text-slate-400">
                Estimated hotspot users
                <input name="estimatedUsers" type="text" maxLength={80} placeholder="Optional" className="mt-2 w-full rounded-xl border border-white/10 bg-[#0b1018] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-blue-400" />
              </label>
              <label className="block text-xs font-medium text-slate-400 sm:col-span-2">
                Current setup
                <textarea name="currentSetup" required minLength={10} maxLength={2000} rows={4} placeholder="Router models, RouterOS version, current hotspot setup..." className="mt-2 w-full resize-y rounded-xl border border-white/10 bg-[#0b1018] px-4 py-3.5 text-sm leading-6 text-white outline-none transition placeholder:text-slate-600 focus:border-blue-400" />
              </label>
              <label className="block text-xs font-medium text-slate-400 sm:col-span-2">
                What would you like help with?
                <textarea name="requirements" required minLength={10} maxLength={2000} rows={5} placeholder="Describe the outcome you need and any important requirements..." className="mt-2 w-full resize-y rounded-xl border border-white/10 bg-[#0b1018] px-4 py-3.5 text-sm leading-6 text-white outline-none transition placeholder:text-slate-600 focus:border-blue-400" />
              </label>
              <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-500 px-5 py-4 text-sm font-semibold transition hover:bg-blue-400 sm:col-span-2">
                Submit for review <Send size={16} />
              </button>
            </form>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
