import type { Metadata } from "next";
import { ArrowRight, CircleHelp, Server, ShieldCheck } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { PageHero } from "@/components/website/page-hero";

export const metadata: Metadata = {
  title: "Mikhmon Hosting | COSMAS TECH",
  description: "Planned Mikhmon hosting. Check availability, setup requirements and rollout before ordering.",
};

export default function MikhmonHostingPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Mikhmon Hosting"
        title="Manage hotspots"
        accent="from your own space."
        description="A hosted Mikhmon workspace is being planned for hotspot operators. Ask us about current availability, setup requirements and the rollout before placing an order."
      />
      <section className="px-5 pb-24 sm:px-8 sm:pb-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
          <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-br from-[#142039] to-[#111722] p-7 sm:p-10">
            <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-blue-500/15 blur-[80px]" />
            <div className="relative">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-500/10 text-blue-300">
                <Server size={23} />
              </div>
              <h2 className="mt-7 text-3xl font-semibold">A dedicated workspace</h2>
              <p className="mt-4 max-w-lg text-sm leading-7 text-slate-400">
                The planned service is intended to give each customer a separate environment and a convenient address for accessing Mikhmon.
              </p>
              <div className="mt-8 rounded-2xl border border-white/10 bg-[#090e18]/70 p-5 sm:p-6">
                <div className="text-[10px] uppercase tracking-[0.2em] text-slate-500">Example address</div>
                <div className="mt-2 break-all text-xl font-semibold sm:text-2xl">yourbusiness<span className="text-blue-400">.cosmas.tech</span></div>
                <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
                  <ShieldCheck size={15} className="text-cyan-300" />
                  Concept only — availability is not yet confirmed
                </div>
              </div>
            </div>
          </div>
          <div>
            <div className="mb-5 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-blue-400">
              <span className="h-px w-8 bg-blue-500" />
              Getting started
            </div>
            <h2 className="text-3xl font-semibold">Check fit and availability first</h2>
            <p className="mt-4 text-sm leading-7 text-slate-400">
              We are still completing billing and automated provisioning. Until those systems are ready, each enquiry must be reviewed and activation cannot be assumed.
            </p>
            <ol className="mt-7 space-y-4">
              {[
                "Tell us about your hotspot and MikroTik setup.",
                "Confirm compatibility, hosting availability and current plan details.",
                "Agree on price and setup before any order is accepted.",
              ].map((step, index) => (
                <li key={step} className="flex gap-4 text-sm leading-6 text-slate-300">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-500/15 text-xs text-blue-300">{index + 1}</span>
                  {step}
                </li>
              ))}
            </ol>
            <a href="/dashboard/hosting-request" className="mt-8 inline-flex items-center gap-2 rounded-xl bg-blue-500 px-6 py-4 text-sm font-semibold transition hover:bg-blue-400">
              Request hosting review <ArrowRight size={16} />
            </a>
            <p className="mt-4 text-xs leading-6 text-slate-500">
              Want to preview the page? See the <a href="/pricing" className="font-medium text-blue-300 underline decoration-blue-300/30 underline-offset-4 hover:text-blue-200">demo rates</a> — they are not live offers.
            </p>
          </div>
        </div>
        <div className="mx-auto mt-8 flex max-w-7xl gap-4 rounded-2xl border border-white/[0.08] bg-[#111722] p-5 sm:p-6">
          <CircleHelp className="mt-0.5 shrink-0 text-blue-300" size={20} />
          <p className="text-sm leading-7 text-slate-400">
            Already have an environment in mind? Include the number of routers, expected users and any special requirements when you contact us. Do not send passwords or private network credentials.
          </p>
        </div>
      </section>
    </PageShell>
  );
}
