import type { ReactNode } from "react";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <main className="min-h-screen overflow-hidden bg-[#07090e] text-white">
      <SiteHeader />
      {children}
      <SiteFooter />
    </main>
  );
}
