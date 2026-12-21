"use client";

import type { FormEvent } from "react";
import { ArrowRight, Mail, ShieldCheck } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";

export default function ContactForm() {
  function prepareEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "");
    const email = String(form.get("email") ?? "");
    const service = String(form.get("service") ?? "");
    const message = String(form.get("message") ?? "");
    const subject = encodeURIComponent(`COSMAS TECH enquiry — ${service}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nService: ${service}\n\n${message}`);
    window.location.href = `mailto:info@cosmas.tech?subject=${subject}&body=${body}`;
  }

  return (
    <PageShell>
      <section className="px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:pt-3">
            <div className="mb-6 text-[10px] font-semibold uppercase tracking-[0.23em] text-blue-400">Contact</div>
            <h1 className="text-[clamp(2.75rem,5vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.055em]">
              Let&apos;s discuss <span className="text-blue-400">your project.</span>
            </h1>
            <p className="mt-5 max-w-lg text-sm leading-7 text-slate-400">
              Tell us what you are trying to build or fix. Include enough detail for us to understand the network and the outcome you need.
            </p>
            <div className="mt-8 space-y-3">
              <a href="mailto:info@cosmas.tech" className="flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-[#111722] p-5 transition hover:border-blue-400/25">
                <Mail className="text-blue-400" size={21} />
                <div><div className="text-xs text-slate-500">Email</div><div className="mt-1 text-sm">info@cosmas.tech</div></div>
              </a>
              <div className="rounded-2xl border border-white/[0.08] bg-[#111722] p-5">
                <h2 className="text-sm font-semibold">Helpful details to include</h2>
                <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-400">
                  <li>• Your current setup and equipment</li>
                  <li>• The issue or result you have in mind</li>
                  <li>• Any timing or operating constraints</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="rounded-3xl border border-white/[0.08] bg-[#111722] p-6 sm:p-8 lg:p-10">
            <div className="mb-7 flex items-start gap-3 rounded-2xl border border-blue-400/15 bg-blue-500/[0.06] p-4 text-xs leading-6 text-blue-100/80">
              <ShieldCheck className="mt-0.5 shrink-0 text-blue-300" size={17} />
              The form opens a prepared email in your mail application. Please do not include passwords, private keys or other access credentials.
            </div>
            <form onSubmit={prepareEmail} className="grid gap-5 sm:grid-cols-2">
              <label className="block text-xs font-medium text-slate-400">Name<input name="name" required autoComplete="name" className="mt-2 w-full rounded-xl border border-white/10 bg-[#0b1018] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-blue-400" /></label>
              <label className="block text-xs font-medium text-slate-400">Email<input name="email" type="email" required autoComplete="email" className="mt-2 w-full rounded-xl border border-white/10 bg-[#0b1018] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-blue-400" /></label>
              <label className="block text-xs font-medium text-slate-400 sm:col-span-2">Service inquiry<select name="service" className="mt-2 w-full rounded-xl border border-white/10 bg-[#0b1018] px-4 py-3.5 text-sm text-white outline-none transition focus:border-blue-400"><option>MikroTik Management</option><option>Mikhmon Hosting</option><option>WireGuard VPN</option><option>Network Solutions</option><option>General enquiry</option></select></label>
              <label className="block text-xs font-medium text-slate-400 sm:col-span-2">Message<textarea name="message" required rows={6} placeholder="A short overview of your network and what you need..." className="mt-2 w-full resize-y rounded-xl border border-white/10 bg-[#0b1018] px-4 py-3.5 text-sm leading-6 text-white outline-none transition placeholder:text-slate-600 focus:border-blue-400" /></label>
              <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-500 px-5 py-4 text-sm font-semibold transition hover:bg-blue-400 sm:col-span-2">
                Open email draft <ArrowRight size={16} />
              </button>
            </form>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
