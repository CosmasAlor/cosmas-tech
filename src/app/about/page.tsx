import type { Metadata } from "next";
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
      <section className="px-5 pb-28 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2">
          <article className="border-l border-blue-400/30 pl-7">
            <h2 className="text-2xl font-semibold">Our mission</h2>
            <p className="mt-4 text-sm leading-8 text-slate-400">Provide clear, reliable and maintainable technology solutions for businesses and network operators.</p>
          </article>
          <article className="border-l border-cyan-400/30 pl-7">
            <h2 className="text-2xl font-semibold">Our approach</h2>
            <p className="mt-4 text-sm leading-8 text-slate-400">Understand the environment, confirm the scope, implement carefully and preserve the systems already in use.</p>
          </article>
        </div>
      </section>
    </PageShell>
  );
}
