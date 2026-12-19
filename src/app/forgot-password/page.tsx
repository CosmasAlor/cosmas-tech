import type { Metadata } from "next";
import { KeyRound } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";

export const metadata: Metadata = {
  title: "Reset password | COSMAS TECH",
  description: "Reset a COSMAS TECH customer password.",
};

export default function ForgotPasswordPage() {
  return (
    <PageShell>
      <section className="px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-md rounded-3xl border border-white/[0.08] bg-[#111722] p-8 text-center">
          <KeyRound className="mx-auto text-blue-400" size={28} />
          <h1 className="mt-6 text-3xl font-semibold">Reset password</h1>
          <p className="mt-4 text-sm leading-7 text-slate-400">
            Password reset will be available after secure authentication is implemented.
          </p>
          <div className="mt-6 rounded-xl border border-amber-400/20 bg-amber-400/[0.06] px-4 py-3 text-xs text-amber-100/80">
            Password reset: Pending
          </div>
        </div>
      </section>
    </PageShell>
  );
}
