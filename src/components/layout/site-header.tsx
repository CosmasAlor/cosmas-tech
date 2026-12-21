"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, X, Zap } from "lucide-react";
import { signOut, useSession } from "next-auth/react";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Mikhmon", href: "/mikhmon-hosting" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { data: session, status, update } = useSession();
  const refreshedSession = useRef(false);
  const isAuthenticated = status === "authenticated";
  const isAdministrator =
    session?.user.role === "ADMINISTRATOR" || session?.user.role === "SUPER_ADMINISTRATOR";
  const accountHref = isAdministrator ? "/admin" : "/dashboard";

  useEffect(() => {
    if (refreshedSession.current) return;
    refreshedSession.current = true;
    void update();
  }, [update]);

  return (
    <header className="relative z-50 px-5 pt-5 sm:px-8">
      <div className="mx-auto flex max-w-7xl items-center justify-between rounded-2xl border border-white/[0.09] bg-[#10141c]/85 px-5 py-4 backdrop-blur-xl sm:px-7">
        <Link href="/" className="flex items-center gap-3" aria-label="COSMAS TECH home">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-500 shadow-lg shadow-blue-500/30">
            <Zap size={20} fill="white" />
          </span>
          <span className="text-[15px] font-bold tracking-[0.13em]">
            COSMAS <span className="text-blue-400">TECH</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-5 text-[13px] text-slate-400 lg:flex xl:gap-7" aria-label="Primary navigation">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-white">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          {status === "loading" ? (
            <div className="h-10 w-32 animate-pulse rounded-xl bg-white/[0.06]" aria-hidden="true" />
          ) : isAuthenticated ? (
            <>
              <Link href={accountHref} className="text-sm text-slate-300 transition hover:text-white">
                {isAdministrator ? "Admin" : "Dashboard"}
              </Link>
              <button
                type="button"
                onClick={() => void signOut({ redirectTo: "/" })}
                className="rounded-xl bg-blue-500 px-5 py-3 text-xs font-semibold transition hover:bg-blue-400"
              >
                Sign out
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="text-sm text-slate-300 transition hover:text-white">
                Sign in
              </Link>
              <Link href="/register" className="rounded-xl bg-blue-500 px-5 py-3 text-xs font-semibold transition hover:bg-blue-400">
                Get started
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          className="rounded-lg border border-white/10 p-2 lg:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      {menuOpen && (
        <nav className="mx-auto mt-2 max-w-7xl rounded-xl border border-white/10 bg-[#10141c] p-5 lg:hidden" aria-label="Mobile navigation">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="block border-b border-white/[0.06] py-3 text-sm text-slate-300"
            >
              {item.label}
            </Link>
          ))}
          <div className="mt-4 grid grid-cols-2 gap-3">
            {status === "loading" ? (
              <div className="col-span-2 h-11 animate-pulse rounded-lg bg-white/[0.06]" aria-hidden="true" />
            ) : isAuthenticated ? (
              <>
                <Link href={accountHref} onClick={() => setMenuOpen(false)} className="rounded-lg border border-white/10 p-3 text-center text-sm text-slate-300">
                  {isAdministrator ? "Admin" : "Dashboard"}
                </Link>
                <button
                  type="button"
                  onClick={() => void signOut({ redirectTo: "/" })}
                  className="rounded-lg bg-blue-500 p-3 text-center text-sm font-semibold"
                >
                  Sign out
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="rounded-lg border border-white/10 p-3 text-center text-sm text-slate-300">
                  Sign in
                </Link>
                <Link href="/register" className="rounded-lg bg-blue-500 p-3 text-center text-sm font-semibold">
                  Get started
                </Link>
              </>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
