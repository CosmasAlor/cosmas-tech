import type { Metadata } from "next";
import { Network, Router, Server, ShieldCheck } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { PageHero } from "@/components/website/page-hero";

export const metadata: Metadata = {
  title: "Services | COSMAS TECH",
  description: "MikroTik, hosted Mikhmon, WireGuard and professional network services.",
};

const services = [
  {
    title: "MikroTik Management",
    description: "Configuration, remote management and ongoing technical support.",
    icon: Router,
    benefits: ["Router configuration", "Backup and restoration", "Monitoring and troubleshooting"],
  },
  {
    title: "Mikhmon Hosting",
    description: "A hosted hotspot management environment with a dedicated customer subdomain.",
    icon: Server,
    benefits: ["Dedicated environment", "Subscription management", "Technical support"],
  },
  {
    title: "WireGuard VPN",
    description: "Secure management VPN planning and controlled network connectivity.",
    icon: ShieldCheck,
    benefits: ["MikroTik management VPN", "Router-to-VPS VPN", "Secure onboarding"],
  },
  {
    title: "Network Solutions",
    description: "Practical network, ISP and hotspot deployment services.",
    icon: Network,
    benefits: ["Hotspot deployment", "Wireless planning", "RADIUS integration"],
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
      <section className="px-5 pb-28 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-2">
          {services.map((service) => (
            <article key={service.title} className="rounded-3xl border border-white/[0.08] bg-[#111722] p-8 sm:p-10">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-500/10 text-blue-300">
                <service.icon size={23} />
              </div>
              <h2 className="mt-7 text-2xl font-semibold">{service.title}</h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-slate-400">{service.description}</p>
              <ul className="mt-6 space-y-3">
                {service.benefits.map((benefit) => (
                  <li key={benefit} className="text-sm text-slate-300">• {benefit}</li>
                ))}
              </ul>
              <a href="/contact" className="mt-8 inline-flex rounded-xl border border-blue-400/20 bg-blue-500/10 px-5 py-3 text-sm font-semibold text-blue-300">
                Request a quotation
              </a>
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
