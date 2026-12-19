"use client";

import type { FormEvent } from "react";
import { Mail, MessageCircle } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";

export default function ContactPage() {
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
      <section className="px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <div className="mb-6 text-[10px] font-semibold uppercase tracking-[0.23em] text-blue-400">Contact</div>
            <h1 className="text-5xl font-semibold leading-[1.05] tracking-[-0.055em] sm:text-6xl">
              Let&apos;s discuss <span className="text-blue-400">your project.</span>
            </h1>
            <div className="mt-10 space-y-4">
              <a href="mailto:info@cosmas.tech" className="flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-[#111722] p-5">
                <Mail className="text-blue-400" size={21} />
                <div><div className="text-xs text-slate-500">Email</div><div className="mt-1 text-sm">info@cosmas.tech</div></div>
              </a>
              <div className="flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-[#111722] p-5">
                <MessageCircle className="text-cyan-300" size={21} />
                <div><div className="text-xs text-slate-500">WhatsApp</div><div className="mt-1 text-sm">Pending confirmation</div></div>
              </div>
            </div>
          </div>
          <div className="rounded-3xl border border-white/[0.08] bg-[#111722] p-6 sm:p-8">
            <div className="mb-6 rounded-xl border border-amber-400/20 bg-amber-400/[0.06] px-4 py-3 text-xs leading-5 text-amber-100/80">
              This form prepares an email in your mail application. Direct form submission is pending backend configuration.
            </div>
            <form onSubmit={prepareEmail} className="grid gap-5 sm:grid-cols-2">
              <label className="text-xs text-slate-400">Name<input name="name" required className="mt-2 w-full rounded-xl border border-white/10 bg-[#0b1018] px-4 py-3 text-sm text-white outline-none focus:border-blue-400" /></label>
              <label className="text-xs text-slate-400">Email<input name="email" type="email" required className="mt-2 w-full rounded-xl border border-white/10 bg-[#0b1018] px-4 py-3 text-sm text-white outline-none focus:border-blue-400" /></label>
              <label className="text-xs text-slate-400 sm:col-span-2">Service inquiry<select name="service" className="mt-2 w-full rounded-xl border border-white/10 bg-[#0b1018] px-4 py-3 text-sm text-white outline-none focus:border-blue-400"><option>MikroTik Management</option><option>Mikhmon Hosting</option><option>WireGuard VPN</option><option>Network Solutions</option><option>General enquiry</option></select></label>
              <label className="text-xs text-slate-400 sm:col-span-2">Message<textarea name="message" required rows={6} className="mt-2 w-full resize-y rounded-xl border border-white/10 bg-[#0b1018] px-4 py-3 text-sm text-white outline-none focus:border-blue-400" /></label>
              <button type="submit" className="rounded-xl bg-blue-500 px-5 py-4 text-sm font-semibold sm:col-span-2">Prepare email</button>
            </form>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
