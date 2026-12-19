
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Cable,
  Check,
  ChevronRight,
  Globe2,
  Menu,
  Network,
  Router,
  Server,
  ShieldCheck,
  Wifi,
  X,
  Zap,
} from "lucide-react";

const services = [
  {
    id: "01",
    title: "Network infrastructure",
    description:
      "Design, configuration and management of reliable networks for businesses and internet service providers.",
    icon: Network,
    className: "md:col-span-7",
  },
  {
    id: "02",
    title: "Mikhmon hosting",
    description:
      "Your own hosted hotspot management platform, with a dedicated environment and simple online access.",
    icon: Server,
    className: "md:col-span-5",
  },
  {
    id: "03",
    title: "Secure connectivity",
    description:
      "WireGuard VPN and secure remote management for your network infrastructure.",
    icon: ShieldCheck,
    className: "md:col-span-5",
  },
  {
    id: "04",
    title: "Wireless solutions",
    description:
      "Hotspot deployment, wireless coverage planning and professional network support.",
    icon: Wifi,
    className: "md:col-span-7",
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main className="min-h-screen overflow-hidden bg-[#07090e] text-white">
      {/* Navigation */}
      <header className="relative z-50 px-5 pt-5 sm:px-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between rounded-2xl border border-white/[0.09] bg-[#10141c]/85 px-5 py-4 backdrop-blur-xl sm:px-7">
          <a href="#home" className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-500 shadow-lg shadow-blue-500/30">
              <Zap size={20} fill="white" />
            </div>
            <span className="text-[15px] font-bold tracking-[0.13em]">
              COSMAS <span className="text-blue-400">TECH</span>
            </span>
          </a>

          <nav className="hidden items-center gap-9 text-[13px] text-slate-400 lg:flex">
            <a href="#home" className="transition hover:text-white">Home</a>
            <a href="#services" className="transition hover:text-white">Solutions</a>
            <a href="#hosting" className="transition hover:text-white">Mikhmon</a>
            <a href="#about" className="transition hover:text-white">About</a>
            <a href="#contact" className="transition hover:text-white">Contact</a>
          </nav>

          <div className="hidden items-center gap-5 sm:flex">
            <a href="/login" className="text-sm text-slate-300 transition hover:text-white">
              Sign in
            </a>
            <a
              href="/register"
              className="group flex items-center gap-2 rounded-xl bg-blue-500 px-5 py-3 text-xs font-semibold transition hover:bg-blue-400"
            >
              Get started
              <ArrowUpRight size={15} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>

          <button
            className="rounded-lg border border-white/10 p-2 sm:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>

        {menuOpen && (
          <nav className="mx-auto mt-2 max-w-7xl rounded-xl border border-white/10 bg-[#10141c] p-5 sm:hidden">
            {[
              ["Home", "#home"],
              ["Solutions", "#services"],
              ["Mikhmon", "#hosting"],
              ["About", "#about"],
              ["Contact", "#contact"],
              ["Sign in", "/login"],
            ].map(([label, href]) => (
              <a
                key={label}
                href={href}
                onClick={closeMenu}
                className="block border-b border-white/[0.06] py-3 text-sm text-slate-300"
              >
                {label}
              </a>
            ))}
            <a href="/register" onClick={closeMenu} className="mt-4 block rounded-lg bg-blue-500 p-3 text-center text-sm font-semibold">
              Get started
            </a>
          </nav>
        )}
      </header>

      {/* Hero */}
      <section id="home" className="relative px-5 sm:px-8">
        <div className="pointer-events-none absolute left-1/2 top-10 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-blue-600/[0.12] blur-[150px]" />

        <div className="relative mx-auto grid min-h-[690px] max-w-7xl items-center gap-14 py-24 lg:grid-cols-[1.05fr_0.95fr] lg:py-28">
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
            className="relative mx-auto aspect-square w-full max-w-[530px]"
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
      <section id="services" className="bg-[#0b0e15] px-5 py-28 sm:px-8">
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

          <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
            {services.map((service, index) => (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className={`${service.className} group relative overflow-hidden rounded-3xl border border-white/[0.08] bg-[#111722] p-8 transition duration-500 hover:border-blue-400/30 sm:p-10`}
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
                    <a href="#contact" className="mt-7 inline-flex items-center gap-2 text-xs font-semibold text-blue-400 transition group-hover:gap-4">
                      Explore service <ArrowRight size={15} />
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Mikhmon feature */}
      <section id="hosting" className="relative overflow-hidden px-5 py-28 sm:px-8">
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
              Mikhmon hosting designed for hotspot operators. Get a dedicated
              hosted environment, a personal subdomain and a simpler way
              to manage your service.
            </p>

            <div className="mt-8 space-y-4">
              {[
                "Dedicated Mikhmon environment",
                "Personal subdomain",
                "Central customer management",
                "Subscription and renewal management",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 text-sm text-slate-300">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-500/15 text-blue-300">
                    <Check size={13} />
                  </span>
                  {item}
                </div>
              ))}
            </div>

            <a href="#contact" className="mt-10 inline-flex items-center gap-3 rounded-xl bg-blue-500 px-6 py-4 text-sm font-semibold transition hover:bg-blue-400">
              Discover Mikhmon hosting <ArrowUpRight size={17} />
            </a>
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
      <section id="about" className="border-y border-white/[0.07] bg-[#0b0e15] px-5 py-24 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:items-center">
          <div>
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
            <a href="#contact" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-blue-400 hover:text-blue-300">
              Talk about your project <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </section>

      <section id="contact" className="relative overflow-hidden px-5 py-28 sm:px-8">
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
          <a href="mailto:info@cosmas.tech" className="mt-9 inline-flex items-center gap-3 rounded-xl bg-blue-500 px-7 py-4 text-sm font-semibold transition hover:bg-blue-400">
            Contact COSMAS TECH <ArrowUpRight size={17} />
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.08] bg-[#07090e] px-5 py-10 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 sm:flex-row sm:items-center">
          <div>
            <div className="text-sm font-bold tracking-[0.13em]">
              COSMAS <span className="text-blue-400">TECH</span>
            </div>
            <p className="mt-2 text-xs text-slate-600">Technology without boundaries.</p>
          </div>
          <div className="flex flex-wrap gap-6 text-xs text-slate-500">
            <a href="#services" className="hover:text-white">Solutions</a>
            <a href="#hosting" className="hover:text-white">Mikhmon</a>
            <a href="#about" className="hover:text-white">About</a>
            <a href="#contact" className="hover:text-white">Contact</a>
          </div>
          <div className="text-xs text-slate-600">
            © COSMAS TECH
          </div>
        </div>
      </footer>
    </main>
  );
}
