import type { Metadata } from "next";
import { ArrowRight, Network, Router, Server, ShieldCheck } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { PageHero } from "@/components/website/page-hero";

export const metadata: Metadata = {
  title: "Services | COSMAS TECH",
  description: "MikroTik, planned Mikhmon hosting, WireGuard and professional network services.",
};

const services = [
  {
    title: "MikroTik Management",
    description: "Keep your router and network configuration understandable, maintainable and aligned with your day-to-day operations.",
    icon: Router,
    benefits: ["Router setup and configuration review", "Configuration backup and recovery planning", "Troubleshooting and ongoing support"],
  },
  {
    title: "Mikhmon Hosting",
    description: "Planned customer-specific Mikhmon hosting. Availability, setup requirements and rollout are confirmed during review.",
    icon: Server,
    benefits: ["Customer-specific environment (planned)", "Subdomain and access setup (subject to availability)", "Availability and plan confirmed before ordering"],
  },
  {
    title: "WireGuard VPN",
    description: "Plan secure remote connectivity between your network equipment, staff and the systems they need to manage.",
    icon: ShieldCheck,
    benefits: ["MikroTik management access", "Router-to-server connectivity", "Access and configuration guidance"],
  },
  {
    title: "Network Solutions",
    description: "Design and implementation support for wireless networks, ISP operations and customer hotspot services.",
    icon: Network,
    benefits: ["Hotspot and wireless deployment", "Coverage and equipment planning", "RADIUS integration scoping"],
  },
];

export default function ServicesPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Services"
        title="Infrastructure designed"
        accent="around your needs."
        description="Practical technology services for businesses, network operators and internet service providers."
      />
      <section className="px-5 pb-24 sm:px-8 sm:pb-28">
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-2">
          {services.map((service, index) => (
            <article key={service.title} className="group relative overflow-hidden rounded-3xl border border-white/[0.08] bg-[#111722] p-7 transition hover:border-blue-400/25 sm:p-9">
              <div className="absolute -right-14 -top-14 h-40 w-40 rounded-full bg-blue-500/[0.08] blur-[60px] transition group-hover:bg-blue-500/15" />
              <div className="relative flex min-h-full flex-col">
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-500/10 text-blue-300">
                    <service.icon size={23} />
                  </div>
                  <span className="text-xs tracking-[0.18em] text-slate-600">0{index + 1}</span>
                </div>
                <h2 className="mt-7 text-2xl font-semibold">{service.title}</h2>
                <p className="mt-3 max-w-xl text-sm leading-7 text-slate-400">{service.description}</p>
                <ul className="mt-6 space-y-3 border-t border-white/[0.08] pt-5">
                  {service.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-3 text-sm leading-6 text-slate-300">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
                      {benefit}
                    </li>
                  ))}
                </ul>
                <a href="/contact" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-blue-300 transition group-hover:gap-3">
                  Discuss this service <ArrowRight size={16} />
                </a>
              </div>
            </article>
          ))}
        </div>
        <div className="mx-auto mt-8 flex max-w-7xl flex-col justify-between gap-5 rounded-3xl border border-blue-400/15 bg-blue-500/[0.06] p-7 sm:flex-row sm:items-center sm:p-9">
          <div>
            <h2 className="text-xl font-semibold">Not sure what you need?</h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">Share what you are trying to achieve. We can help define the scope before discussing an estimate.</p>
          </div>
          <a href="/contact" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-500 px-5 py-3 text-sm font-semibold transition hover:bg-blue-400">
            Start a conversation <ArrowRight size={16} />
          </a>
        </div>
      </section>
    </PageShell>
  );
}
