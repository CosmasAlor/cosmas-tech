import Link from "next/link";

const footerLinks = [
  { label: "Services", href: "/services" },
  { label: "Mikhmon Hosting", href: "/mikhmon-hosting" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Legal", href: "/legal" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#07090e] px-5 py-14 sm:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_0.8fr]">
        <div>
          <div className="text-sm font-bold tracking-[0.13em]">
            COSMAS <span className="text-blue-400">TECH</span>
          </div>
          <p className="mt-3 max-w-sm text-sm leading-6 text-slate-500">
            Practical networking, hosting and secure connectivity for businesses and network operators.
          </p>
        </div>
        <nav className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm text-slate-500" aria-label="Footer navigation">
          {footerLinks.map((link) => (
            <Link key={link.href} href={link.href} className="transition hover:text-white">
              {link.label}
            </Link>
          ))}
        </nav>
        <div>
          <div className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">Get in touch</div>
          <a href="mailto:info@cosmas.tech" className="mt-3 inline-block text-sm text-blue-300 transition hover:text-blue-200">
            info@cosmas.tech
          </a>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-7xl border-t border-white/[0.08] pt-5 text-xs text-slate-600">
        © COSMAS TECH
      </div>
    </footer>
  );
}
