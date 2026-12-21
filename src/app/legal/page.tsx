import type { Metadata } from "next";
import { ArrowRight, FileCheck2, LockKeyhole, ShieldAlert, WalletCards } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { PageHero } from "@/components/website/page-hero";

export const metadata: Metadata = {
  title: "Terms and Privacy | COSMAS TECH",
  description: "COSMAS TECH legal and hosting policy documents.",
};

const policies = [
  { title: "Terms of Service", text: "Service scope, customer responsibilities, payment terms and how changes to agreed work are handled.", icon: FileCheck2 },
  { title: "Privacy Policy", text: "What account and service information is collected, why it is used, how long it is retained and how to ask questions.", icon: LockKeyhole },
  { title: "Acceptable Use", text: "The permitted use of hosted services and network access, including activity that could affect other users.", icon: ShieldAlert },
  { title: "Hosting Terms", text: "Hosting plan limits, billing, renewals, cancellation, suspension and handling of customer data.", icon: WalletCards },
];

export default function LegalPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Legal"
        title="Policies"
        accent="before you sign up."
        description="Clear service terms and privacy information matter. The policy documents below are not published yet and should not be treated as finalized legal terms."
      />
      <section className="px-5 pb-24 sm:px-8 sm:pb-28">
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-2">
          {policies.map((policy) => (
            <article key={policy.title} className="rounded-3xl border border-white/[0.08] bg-[#111722] p-7 sm:p-8">
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-blue-300">
                  <policy.icon size={20} />
                </div>
                <h2 className="text-xl font-semibold">{policy.title}</h2>
              </div>
              <p className="mt-5 text-sm leading-7 text-slate-400">{policy.text}</p>
              <div className="mt-6 border-t border-white/[0.08] pt-5 text-xs font-medium uppercase tracking-[0.16em] text-amber-300">Not yet published</div>
            </article>
          ))}
        </div>
        <div className="mx-auto mt-6 flex max-w-7xl flex-col justify-between gap-5 rounded-3xl border border-amber-400/15 bg-amber-400/[0.04] p-7 sm:flex-row sm:items-center sm:p-8">
          <p className="max-w-3xl text-sm leading-7 text-slate-300">
            These summaries are informational, not contractual terms. Please contact COSMAS TECH to confirm applicable terms before purchasing or sharing sensitive information.
          </p>
          <a href="/contact" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:border-blue-400/40">
            Contact us <ArrowRight size={16} />
          </a>
        </div>
      </section>
    </PageShell>
  );
}
