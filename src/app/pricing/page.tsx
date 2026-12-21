import type { Metadata } from "next";
import { ArrowRight, BadgeDollarSign, ClipboardList, Layers3, Wrench } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { PageHero } from "@/components/website/page-hero";

export const metadata: Metadata = {
  title: "Pricing | COSMAS TECH",
  description: "Illustrative Mikhmon hosting prices and service quotation information.",
};

const demoPlans = [
  { name: "Starter", price: "$9", note: "Illustrative entry-tier amount." },
  { name: "Growth", price: "$19", note: "Illustrative mid-tier amount." },
  { name: "Business", price: "$39", note: "Illustrative upper-tier amount." },
];

export default function PricingPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Pricing"
        title="Example plans"
        accent="with demo pricing."
        description="These sample Mikhmon hosting rates are for website demonstration only. Real prices, plan limits and availability must be confirmed before launch."
      />
      <section className="px-5 pb-24 sm:px-8 sm:pb-28">
        <div className="mx-auto mb-5 flex max-w-7xl items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-blue-300">
          <BadgeDollarSign size={17} />
          <span>Demo rates · USD per month</span>
        </div>
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-3">
          {demoPlans.map((plan, index) => (
            <article key={plan.name} className={`relative overflow-hidden rounded-3xl border bg-[#111722] p-7 sm:p-8 ${index === 1 ? "border-blue-400/40 shadow-xl shadow-blue-950/20" : "border-white/[0.08]"}`}>
              {index === 1 && <div className="absolute right-5 top-5 rounded-full border border-blue-400/20 bg-blue-500/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-blue-300">Demo</div>}
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Sample plan</div>
              <h2 className="mt-4 text-2xl font-semibold">{plan.name}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-400">{plan.note}</p>
              <div className="mt-7 flex items-baseline gap-2 border-b border-white/[0.08] pb-6">
                <span className="text-5xl font-semibold tracking-tight">{plan.price}</span>
                <span className="text-sm text-slate-500">/ month</span>
              </div>
              <p className="mt-5 min-h-12 text-xs leading-6 text-slate-500">
                Example price only. Features, resource limits and service availability are not confirmed.
              </p>
              <a href="/contact" className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 px-5 py-3.5 text-sm font-semibold text-slate-200 transition hover:border-blue-400/40 hover:text-white">
                Ask about hosting <ArrowRight size={15} />
              </a>
            </article>
          ))}
        </div>
        <div className="mx-auto mt-4 flex max-w-7xl gap-3 rounded-2xl border border-amber-400/20 bg-amber-400/[0.05] p-4 text-xs leading-6 text-amber-100/80 sm:p-5">
          <BadgeDollarSign className="mt-0.5 shrink-0 text-amber-300" size={18} />
          <p>
            <strong className="text-amber-200">Demonstration only:</strong> these amounts are mock prices for previewing the page, not live offers or confirmed subscription rates. Do not use them to place an order.
          </p>
        </div>

        <div className="mx-auto mb-5 mt-16 max-w-7xl">
          <div className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-300">Custom service work</div>
          <h2 className="mt-3 text-3xl font-semibold">Project estimates depend on your scope.</h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">
            Network setup, technical support and implementation work are quoted after we understand the equipment, environment and requirements.
          </p>
        </div>
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-3">
          {[
            { title: "Technical requirements", text: "The current network, equipment, integrations and expected outcome.", icon: ClipboardList },
            { title: "Project scope", text: "The agreed work, deliverables and any required materials or access.", icon: Layers3 },
            { title: "Support needs", text: "Whether the work is a one-time engagement or includes ongoing support.", icon: Wrench },
          ].map((item) => (
            <article key={item.title} className="rounded-3xl border border-white/[0.08] bg-[#111722] p-7 sm:p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-500/10 text-blue-300">
                <item.icon size={22} />
              </div>
              <h2 className="mt-6 text-xl font-semibold">{item.title}</h2>
              <p className="mt-3 text-sm leading-7 text-slate-400">{item.text}</p>
            </article>
          ))}
        </div>
        <div className="mx-auto mt-6 grid max-w-7xl gap-8 rounded-3xl border border-white/[0.08] bg-gradient-to-br from-[#131d2d] to-[#0c111b] p-7 sm:p-10 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-300">What happens next</div>
            <h2 className="mt-3 text-2xl font-semibold">A simple quotation process</h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">
              Send a brief description of your project and the outcome you need. We will clarify any open requirements, then provide a quote for the agreed scope. Hosting availability and plan details are confirmed before purchase.
            </p>
          </div>
          <a href="/contact" className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-500 px-6 py-4 text-sm font-semibold transition hover:bg-blue-400">
            Request a quote <ArrowRight size={16} />
          </a>
        </div>
      </section>
    </PageShell>
  );
}
