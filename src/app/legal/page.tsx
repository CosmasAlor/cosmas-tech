import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";
import { PageHero } from "@/components/website/page-hero";

export const metadata: Metadata = {
  title: "Terms and Privacy | COSMAS TECH",
  description: "COSMAS TECH legal and hosting policy documents.",
};

const policies = [
  { title: "Terms of Service", text: "Draft required. Public commercial use must not begin until the terms are reviewed and approved." },
  { title: "Privacy Policy", text: "Draft required. It must describe account, payment, support and hosting data handling." },
  { title: "Acceptable Use Policy", text: "Draft required. It must define prohibited hosting and network activity." },
  { title: "Hosting and Subscription Terms", text: "Draft required. It must define billing, renewals, suspension, cancellation and retention." },
];

export default function LegalPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Legal"
        title="Policies"
        accent="pending legal review."
        description="Commercial launch requires complete and reviewed Terms of Service, Privacy Policy, Acceptable Use and hosting terms."
      />
      <section className="px-5 pb-28 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-2">
          {policies.map((policy) => (
            <article key={policy.title} className="rounded-3xl border border-white/[0.08] bg-[#111722] p-8">
              <h2 className="text-xl font-semibold">{policy.title}</h2>
              <p className="mt-4 text-sm leading-7 text-slate-400">{policy.text}</p>
              <div className="mt-6 text-xs uppercase tracking-[0.16em] text-amber-300">Pending review</div>
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
