import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";
import { PageHero } from "@/components/website/page-hero";

export const metadata: Metadata = {
  title: "Pricing | COSMAS TECH",
  description: "Service quotation and Mikhmon hosting plan information.",
};

export default function PricingPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Pricing"
        title="Clear scope"
        accent="before every engagement."
        description="COSMAS TECH does not publish unconfirmed prices or invented package limits."
      />
      <section className="px-5 pb-28 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-3">
          {[
            { title: "Service work", text: "Quoted according to network size, technical requirements and support scope." },
            { title: "Mikhmon Hosting", text: "Plans and limits must be confirmed before public purchase." },
            { title: "Network Projects", text: "Scope, materials, travel and implementation are itemized in a quotation." },
          ].map((item) => (
            <article key={item.title} className="rounded-3xl border border-white/[0.08] bg-[#111722] p-8">
              <div className="text-xs uppercase tracking-[0.18em] text-blue-400">Quotation</div>
              <h2 className="mt-5 text-2xl font-semibold">{item.title}</h2>
              <p className="mt-4 text-sm leading-7 text-slate-400">{item.text}</p>
              <div className="mt-8 border-t border-white/[0.08] pt-5 text-sm text-slate-500">Price: Pending confirmation</div>
            </article>
          ))}
        </div>
        <a href="/contact" className="mx-auto mt-10 block w-fit rounded-xl bg-blue-500 px-6 py-4 text-sm font-semibold">
          Request a quotation
        </a>
      </section>
    </PageShell>
  );
}
