import type { Metadata } from "next";
import { KeyRound } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { requestPasswordReset } from "@/lib/auth/actions";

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
          <form action={requestPasswordReset} className="mt-7 space-y-4 text-left">
            <label className="block text-xs text-slate-400">Email
              <input name="email" type="email" required autoComplete="email" className="mt-2 w-full rounded-xl border border-white/10 bg-[#0b1018] px-4 py-3 text-sm text-white" />
            </label>
            <button type="submit" className="w-full rounded-xl bg-blue-500 px-5 py-4 text-sm font-semibold">Request reset</button>
          </form>
          <div className="mt-6 rounded-xl border border-amber-400/20 bg-amber-400/[0.06] px-4 py-3 text-xs text-amber-100/80">
            Email delivery is Pending Configuration.
          </div>
        </div>
      </section>
    </PageShell>
  );
}
