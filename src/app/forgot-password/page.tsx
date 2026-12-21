import type { Metadata } from "next";
import { ArrowRight, KeyRound, Mail } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";

export const metadata: Metadata = {
  title: "Reset password | COSMAS TECH",
  description: "Get support to regain access to your COSMAS TECH account.",
};

export default function ForgotPasswordPage() {
  return (
    <PageShell>
      <section className="px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-md rounded-3xl border border-white/[0.08] bg-[#111722] p-7 text-center shadow-2xl shadow-black/20 sm:p-9">
          <KeyRound className="mx-auto text-blue-400" size={28} />
          <h1 className="mt-6 text-3xl font-semibold">Reset password</h1>
          <p className="mt-3 text-sm leading-6 text-slate-400">
            Self-service password reset is not available yet. Contact support and we can help you regain access.
          </p>
          <div className="mt-7 rounded-2xl border border-white/[0.08] bg-[#0b1018] p-5 text-left">
            <div className="flex items-center gap-3">
              <Mail className="text-blue-300" size={19} />
              <div>
                <div className="text-xs text-slate-500">Contact support</div>
                <div className="mt-1 text-sm text-white">info@cosmas.tech</div>
              </div>
            </div>
            <a href="mailto:info@cosmas.tech?subject=COSMAS%20TECH%20password%20reset" className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-500 px-5 py-3.5 text-sm font-semibold transition hover:bg-blue-400">
              Email support <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
