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
    <footer className="border-t border-white/[0.08] bg-[#07090e] px-5 py-10 sm:px-8">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 sm:flex-row sm:items-center">
        <div>
          <div className="text-sm font-bold tracking-[0.13em]">
            COSMAS <span className="text-blue-400">TECH</span>
          </div>
          <p className="mt-2 text-xs text-slate-600">Technology without boundaries.</p>
        </div>
        <nav className="flex flex-wrap gap-6 text-xs text-slate-500" aria-label="Footer navigation">
          {footerLinks.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-white">
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="text-xs text-slate-600">© COSMAS TECH</div>
      </div>
    </footer>
  );
}
