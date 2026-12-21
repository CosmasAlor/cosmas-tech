import type { Metadata } from "next";
import { ArrowRight, Compass, Layers3, ShieldCheck } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { PageHero } from "@/components/website/page-hero";

export const metadata: Metadata = {
  title: "About | COSMAS TECH",
  description: "Learn about COSMAS TECH and our approach to technology and network solutions.",
};

export default function AboutPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="About COSMAS TECH"
        title="Practical technology"
        accent="for real operations."
        description="COSMAS TECH brings networking, infrastructure and secure connectivity together to help organizations operate with confidence."
      />
      <section className="px-5 pb-24 sm:px-8 sm:pb-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-4 md:grid-cols-3">
            {[
              { title: "Understand the environment", text: "We begin with your current setup, requirements and the problem you want to solve.", icon: Compass },
              { title: "Agree on a clear scope", text: "The proposed work and expectations are discussed before implementation begins.", icon: Layers3 },
              { title: "Respect security and continuity", text: "Changes should account for access control and the systems already in operation.", icon: ShieldCheck },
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
          <div className="mt-6 grid gap-8 rounded-3xl border border-white/[0.08] bg-gradient-to-br from-[#142039] to-[#111722] p-7 sm:p-10 md:grid-cols-[0.8fr_1.2fr] md:items-center">
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-300">Our mission</div>
              <h2 className="mt-4 text-3xl font-semibold">Technology that works for the people using it.</h2>
            </div>
            <div>
              <p className="text-sm leading-8 text-slate-400">
                COSMAS TECH brings networking, infrastructure and secure connectivity together for businesses and network operators. The goal is to make technical services practical: clear to scope, careful to implement and easier to maintain.
              </p>
              <a href="/contact" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-300 transition hover:gap-3">
                Tell us what you are building <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
