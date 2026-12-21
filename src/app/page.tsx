
"use client";

import { motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Cable,
  Check,
  ClipboardList,
  Compass,
  ChevronRight,
  Globe2,
  Network,
  Router,
  Server,
  ShieldCheck,
  Wifi,
  Wrench,
} from "lucide-react";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

const services = [
  {
    id: "01",
    title: "Network infrastructure",
    description:
      "Design, configuration and management of reliable networks for businesses and internet service providers.",
    icon: Network,
  },
  {
    id: "02",
    title: "Mikhmon hosting",
    description:
      "A planned hosted hotspot management platform, with a customer-specific environment and online access.",
    icon: Server,
  },
  {
    id: "03",
    title: "Secure connectivity",
    description:
      "WireGuard VPN and secure remote management for your network infrastructure.",
    icon: ShieldCheck,
  },
  {
    id: "04",
    title: "Wireless solutions",
    description:
      "Hotspot deployment, wireless coverage planning and professional network support.",
    icon: Wifi,
  },
];

export default function Home() {
  return (
    <div className="min-h-screen overflow-hidden bg-[#07090e] text-white">
      <SiteHeader />

      <main>
      {/* Hero */}
      <section id="home" className="relative scroll-mt-8 px-5 sm:px-8">
        <div className="pointer-events-none absolute left-1/2 top-10 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-blue-600/[0.12] blur-[150px]" />

        <div className="relative mx-auto grid min-h-[620px] max-w-7xl items-center gap-10 py-20 sm:gap-14 sm:py-24 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="relative z-10"
          >
            <div className="mb-9 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.23em] text-blue-400">
              <span className="h-px w-9 bg-blue-500" />
              Technology without boundaries
            </div>

            <h1 className="max-w-3xl text-[clamp(3.4rem,7vw,6.5rem)] font-semibold leading-[0.98] tracking-[-0.065em]">
              Build better.
              <br />
              <span className="text-slate-500">Connect</span>
              <br />
              <span className="bg-gradient-to-r from-blue-400 via-blue-300 to-cyan-300 bg-clip-text text-transparent">
                smarter.
              </span>
            </h1>

            <p className="mt-9 max-w-lg text-base leading-8 text-slate-400 sm:text-lg">
              Technology and network solutions that help businesses
              connect, operate and grow. From MikroTik infrastructure
              to intelligent hosting.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#services"
                className="group flex items-center gap-4 rounded-xl bg-blue-500 px-6 py-4 text-sm font-semibold shadow-xl shadow-blue-500/20 transition hover:bg-blue-400"
              >
                Explore solutions
                <ArrowUpRight size={17} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <a
                href="#about"
                className="flex items-center gap-2 px-4 py-4 text-sm text-slate-300 transition hover:text-white"
              >
                Discover COSMAS TECH
                <ChevronRight size={16} />
              </a>
            </div>

            <div className="mt-16 flex items-center gap-5 border-t border-white/10 pt-7">
              <div className="flex -space-x-2">
                {[Network, Router, ShieldCheck].map((Icon, i) => (
                  <div key={i} className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#07090e] bg-[#182338] text-blue-300">
                    <Icon size={15} />
                  </div>
                ))}
              </div>
              <p className="text-xs leading-5 text-slate-500">
                Network expertise.
                <br />
                Software-driven solutions.
              </p>
            </div>
          </motion.div>

          {/* Abstract network artwork */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.15 }}
            className="relative mx-auto aspect-square w-full max-w-[500px]"
          >
            <div className="absolute inset-[10%] rounded-full bg-blue-600/20 blur-[90px]" />
            <div className="absolute inset-[8%] rounded-full border border-blue-400/[0.13]" />
            <div className="absolute inset-[17%] rounded-full border border-dashed border-blue-400/20" />
            <div className="absolute inset-[27%] rounded-full border border-blue-400/20" />

            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative flex h-44 w-44 items-center justify-center rounded-full border border-blue-300/30 bg-gradient-to-br from-blue-500/30 to-[#101b32] shadow-[0_0_100px_rgba(37,99,235,0.3)] sm:h-56 sm:w-56">
                <div className="absolute inset-3 rounded-full border border-white/10" />
                <Globe2 size={90} strokeWidth={0.8} className="text-blue-200 sm:h-28 sm:w-28" />
                <div className="absolute -right-3 top-10 h-3 w-3 rounded-full bg-cyan-300 shadow-[0_0_25px_#67e8f9]" />
                <div className="absolute -bottom-2 left-10 h-2 w-2 rounded-full bg-blue-300 shadow-[0_0_20px_#60a5fa]" />
              </div>
            </div>

            {/* Floating labels */}
            <div className="absolute left-[2%] top-[24%] rounded-2xl border border-white/10 bg-[#121925]/90 p-4 shadow-2xl backdrop-blur-xl">
              <Router size={21} className="mb-3 text-blue-400" />
              <div className="text-xs font-semibold">MikroTik</div>
              <div className="mt-1 text-[10px] text-slate-500">Network control</div>
            </div>

            <div className="absolute right-[1%] top-[32%] rounded-2xl border border-white/10 bg-[#121925]/90 p-4 shadow-2xl backdrop-blur-xl">
              <ShieldCheck size={21} className="mb-3 text-cyan-300" />
              <div className="text-xs font-semibold">WireGuard</div>
              <div className="mt-1 text-[10px] text-slate-500">Secure access</div>
            </div>

            <div className="absolute bottom-[13%] left-[15%] rounded-2xl border border-white/10 bg-[#121925]/90 p-4 shadow-2xl backdrop-blur-xl">
              <Server size={21} className="mb-3 text-blue-400" />
              <div className="text-xs font-semibold">Mikhmon</div>
              <div className="mt-1 text-[10px] text-slate-500">Cloud hosting</div>
            </div>

            <div className="absolute bottom-[8%] right-[10%] flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-blue-300/70">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
              Connected thinking
            </div>
          </motion.div>
        </div>

        <div className="mx-auto flex max-w-7xl items-center justify-between border-t border-white/[0.08] py-7 text-[10px] uppercase tracking-[0.2em] text-slate-600">
          <span>Engineering connectivity</span>
          <span className="hidden sm:block">Software · Infrastructure · Networks</span>
          <a href="#services" className="flex items-center gap-2 text-slate-400 hover:text-white">
            Scroll to explore <ArrowDownRight size={15} />
          </a>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="scroll-mt-8 bg-[#0b0e15] px-5 py-24 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 grid gap-7 md:grid-cols-2 md:items-end">
            <div>
              <div className="mb-5 text-[10px] font-semibold uppercase tracking-[0.23em] text-blue-400">
                What we bring to the table
              </div>
              <h2 className="max-w-xl text-4xl font-semibold leading-tight tracking-[-0.045em] sm:text-5xl">
                Infrastructure built for
                <span className="text-slate-500"> what comes next.</span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-slate-400 md:justify-self-end">
              Practical technology services for network operators,
              businesses and organizations. Designed around performance,
              security and control.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {services.map((service, index) => (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="group relative min-h-[300px] overflow-hidden rounded-3xl border border-white/[0.08] bg-[#111722] p-7 transition duration-500 hover:border-blue-400/30 sm:p-9"
              >
                <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-blue-500/[0.07] blur-[65px] transition duration-500 group-hover:bg-blue-500/20" />
                <div className="relative flex h-full flex-col justify-between gap-12">
                  <div className="flex items-start justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-500/10 text-blue-300">
                      <service.icon size={23} />
                    </div>
                    <span className="text-xs tracking-[0.18em] text-slate-600">{service.id}</span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold tracking-tight">{service.title}</h3>
                    <p className="mt-4 max-w-md text-sm leading-7 text-slate-400">
                      {service.description}
                    </p>
                    <a href="/services" className="mt-7 inline-flex items-center gap-2 text-xs font-semibold text-blue-400 transition group-hover:gap-4">
                      Explore service <ArrowRight size={15} />
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-24 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 max-w-2xl">
            <div className="mb-5 text-[10px] font-semibold uppercase tracking-[0.23em] text-blue-400">A clear way forward</div>
            <h2 className="text-4xl font-semibold leading-tight tracking-[-0.045em] sm:text-5xl">
              Good infrastructure starts with <span className="text-slate-500">good questions.</span>
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-slate-400">
              Every project is different. We begin by understanding the environment and agree on the work before implementation starts.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              { number: "01", title: "Understand", text: "Describe your network, the people who use it and the challenge you want to solve.", icon: Compass },
              { number: "02", title: "Define", text: "Confirm the requirements, boundaries and next steps before work begins.", icon: ClipboardList },
              { number: "03", title: "Deliver", text: "Implement the agreed solution with care for the systems already in use.", icon: Wrench },
            ].map((step) => (
              <article key={step.number} className="rounded-3xl border border-white/[0.08] bg-[#111722] p-7 sm:p-8">
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-500/10 text-blue-300">
                    <step.icon size={20} />
                  </span>
                  <span className="text-xs tracking-[0.18em] text-slate-600">{step.number}</span>
                </div>
                <h3 className="mt-7 text-xl font-semibold">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-400">{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Mikhmon feature */}
      <section id="hosting" className="relative scroll-mt-8 overflow-hidden bg-[#0b0e15] px-5 py-24 sm:px-8 sm:py-28">
        <div className="pointer-events-none absolute right-0 top-0 h-[450px] w-[450px] rounded-full bg-blue-600/[0.12] blur-[130px]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
          <div>
            <div className="mb-6 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.23em] text-blue-400">
              <span className="h-px w-8 bg-blue-500" />
              A smarter way to host
            </div>
            <h2 className="text-4xl font-semibold leading-[1.1] tracking-[-0.05em] sm:text-6xl">
              Your hotspot.
              <br />
              Your platform.
              <br />
              <span className="text-blue-400">Your control.</span>
            </h2>
            <p className="mt-7 max-w-lg text-sm leading-8 text-slate-400">
              Mikhmon hosting is being planned for hotspot operators. The concept combines a dedicated environment with a personal subdomain and simple online access.
            </p>

            <div className="mt-8 space-y-4">
              {[
                "Planned dedicated Mikhmon environment",
                "Planned customer subdomain",
                "Customer and subscription management under development",
                "Availability and plan confirmed before ordering",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 text-sm text-slate-300">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-500/15 text-blue-300">
                    <Check size={13} />
                  </span>
                  {item}
                </div>
              ))}
            </div>

            <a href="/mikhmon-hosting" className="mt-10 inline-flex items-center gap-3 rounded-xl bg-blue-500 px-6 py-4 text-sm font-semibold transition hover:bg-blue-400">
              Discover Mikhmon hosting <ArrowUpRight size={17} />
            </a>
            <p className="mt-4 max-w-lg text-xs leading-6 text-slate-500">
              Hosting plans and availability are confirmed directly before an order is accepted.
            </p>
          </div>

          <div className="relative">
            <div className="absolute inset-8 rounded-full bg-blue-500/20 blur-[100px]" />
            <div className="relative rotate-1 rounded-3xl border border-white/10 bg-gradient-to-br from-[#172238] to-[#0c111b] p-5 shadow-2xl sm:p-8">
              <div className="flex items-center justify-between border-b border-white/10 pb-6">
                <div>
                  <div className="text-sm font-semibold">Customer workspace</div>
                  <div className="mt-1 text-xs text-slate-500">Mikhmon hosting concept</div>
                </div>
                <div className="rounded-lg border border-blue-400/20 bg-blue-500/10 p-2 text-blue-300">
                  <Server size={19} />
                </div>
              </div>

              <div className="mt-7 rounded-2xl border border-white/10 bg-[#090e18] p-5 sm:p-7">
                <div className="text-[10px] uppercase tracking-[0.2em] text-slate-500">Your hosted environment</div>
                <div className="mt-3 break-all text-xl font-semibold tracking-tight sm:text-2xl">
                  yourbusiness<span className="text-blue-400">.cosmas.tech</span>
                </div>
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                  <span className="text-xs text-slate-500">Example customer subdomain</span>
                  <span className="rounded-full bg-blue-500/10 px-3 py-1.5 text-[10px] text-blue-300">Concept preview</span>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-4">
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                  <Cable className="mb-4 text-blue-400" size={21} />
                  <div className="text-sm font-semibold">Your instance</div>
                  <div className="mt-1 text-xs text-slate-500">Dedicated environment</div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                  <ShieldCheck className="mb-4 text-cyan-300" size={21} />
                  <div className="text-sm font-semibold">Your access</div>
                  <div className="mt-1 text-xs text-slate-500">Customer workspace</div>
                </div>
              </div>
              <p className="mt-5 text-[10px] leading-5 text-slate-500">
                Planned platform features. Automated provisioning will be implemented
                and tested before being offered to customers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About / CTA */}
      <section id="about" className="scroll-mt-8 border-y border-white/[0.07] px-5 py-24 sm:px-8 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:items-start">
          <div className="md:sticky md:top-12">
            <div className="mb-5 text-[10px] font-semibold uppercase tracking-[0.23em] text-blue-400">
              Built around your infrastructure
            </div>
            <h2 className="text-4xl font-semibold leading-tight tracking-[-0.045em] sm:text-5xl">
              Technology should
              <span className="text-slate-500"> work for you.</span>
            </h2>
          </div>
          <div>
            <p className="text-sm leading-8 text-slate-400">
              COSMAS TECH focuses on practical networking, software hosting
              and secure connectivity. We bring together the tools and
              technical expertise businesses need to operate with confidence.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {[
                ["Practical by design", "Solutions shaped around real operating needs."],
                ["Clear scope", "Requirements and expectations agreed up front."],
                ["Security considered", "Connectivity designed with controlled access in mind."],
                ["Built to maintain", "An approach that respects existing systems."],
              ].map(([title, text]) => (
                <div key={title} className="rounded-2xl border border-white/[0.08] bg-[#111722] p-5">
                  <h3 className="text-sm font-semibold">{title}</h3>
                  <p className="mt-2 text-xs leading-6 text-slate-500">{text}</p>
                </div>
              ))}
            </div>
            <a href="/about" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-blue-400 hover:text-blue-300">
              Talk about your project <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </section>

      <section id="contact" className="relative scroll-mt-8 overflow-hidden px-5 py-24 sm:px-8 sm:py-28">
        <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/15 blur-[120px]" />
        <div className="relative mx-auto max-w-4xl text-center">
          <div className="mb-6 text-[10px] font-semibold uppercase tracking-[0.25em] text-blue-400">
            Let&apos;s build what&apos;s next
          </div>
          <h2 className="text-4xl font-semibold leading-tight tracking-[-0.05em] sm:text-6xl">
            Have a network
            <br />
            <span className="text-blue-400">to transform?</span>
          </h2>
          <p className="mx-auto mt-7 max-w-xl text-sm leading-8 text-slate-400">
            Tell us what you&apos;re building. Let&apos;s discuss the right
            technology solution for your business.
          </p>
          <a href="/contact" className="mt-9 inline-flex items-center gap-3 rounded-xl bg-blue-500 px-7 py-4 text-sm font-semibold transition hover:bg-blue-400">
            Tell us about your project <ArrowUpRight size={17} />
          </a>
        </div>
      </section>
      </main>

      <SiteFooter />
    </div>
  );
}
