import type { Metadata } from "next";
import { Check, Server } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { PageHero } from "@/components/website/page-hero";

export const metadata: Metadata = {
  title: "Mikhmon Hosting | COSMAS TECH",
  description: "Dedicated hosted Mikhmon environments with customer subdomains.",
};

export default function MikhmonHostingPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Mikhmon Hosting"
        title="Manage hotspots"
        accent="from your own space."
        description="A dedicated hosted Mikhmon environment can give hotspot operators a simpler way to manage their service."
      />
      <section className="px-5 pb-28 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
          <div className="rounded-3xl border border-white/[0.08] bg-[#111722] p-8 sm:p-10">
            <Server className="text-blue-400" size={30} />
            <h2 className="mt-7 text-3xl font-semibold">How hosting works</h2>
            <ol className="mt-7 space-y-5">
              {["Select an available hosting plan", "Submit an order", "Complete payment verification", "Receive administrator-controlled activation"].map((step, index) => (
                <li key={step} className="flex gap-4 text-sm text-slate-300">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-500/15 text-xs text-blue-300">{index + 1}</span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h2 className="text-3xl font-semibold">Designed for isolated use</h2>
            <p className="mt-5 text-sm leading-8 text-slate-400">
              The planned platform uses separate customer installations, credentials and storage rather than shared Mikhmon access.
            </p>
            <div className="mt-7 space-y-4">
              {["Dedicated subdomain", "Separate customer environment", "Renewal and support tracking", "Administrator-controlled activation"].map((item) => (
                <div key={item} className="flex items-center gap-3 text-sm text-slate-300">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-500/15 text-blue-300"><Check size={13} /></span>
                  {item}
                </div>
              ))}
            </div>
            <div className="mt-8 rounded-2xl border border-amber-400/20 bg-amber-400/[0.06] p-5 text-sm leading-7 text-amber-100/80">
              <strong className="block text-amber-300">Pending availability</strong>
              Automated provisioning and billing are not yet implemented. Hosting orders will require administrator approval.
            </div>
            <a href="/contact" className="mt-8 inline-flex rounded-xl bg-blue-500 px-6 py-4 text-sm font-semibold">
              Enquire about hosting
            </a>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
