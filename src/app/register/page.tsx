import type { Metadata } from "next";
import { UserPlus } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { registerCustomer } from "@/lib/auth/actions";

export const metadata: Metadata = {
  title: "Create account | COSMAS TECH",
  description: "Create a COSMAS TECH customer account.",
};

export default function RegisterPage() {
  return (
    <PageShell>
      <section className="px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-md rounded-3xl border border-white/[0.08] bg-[#111722] p-8 text-center">
          <UserPlus className="mx-auto text-blue-400" size={28} />
          <h1 className="mt-6 text-3xl font-semibold">Create an account</h1>
          <form action={registerCustomer} className="mt-7 space-y-4 text-left">
            <div className="grid grid-cols-2 gap-3">
              <label className="text-xs text-slate-400">First name<input name="firstName" required className="mt-2 w-full rounded-xl border border-white/10 bg-[#0b1018] px-4 py-3 text-sm text-white" /></label>
              <label className="text-xs text-slate-400">Last name<input name="lastName" required className="mt-2 w-full rounded-xl border border-white/10 bg-[#0b1018] px-4 py-3 text-sm text-white" /></label>
            </div>
            <label className="block text-xs text-slate-400">Email
              <input name="email" type="email" required autoComplete="email" className="mt-2 w-full rounded-xl border border-white/10 bg-[#0b1018] px-4 py-3 text-sm text-white" />
            </label>
            <label className="block text-xs text-slate-400">Password
              <input name="password" type="password" required minLength={10} autoComplete="new-password" className="mt-2 w-full rounded-xl border border-white/10 bg-[#0b1018] px-4 py-3 text-sm text-white" />
            </label>
            <button type="submit" className="w-full rounded-xl bg-blue-500 px-5 py-4 text-sm font-semibold">Create account</button>
          </form>
          <a href="/login" className="mt-6 inline-block text-sm font-semibold text-blue-400">Already have an account?</a>
        </div>
      </section>
    </PageShell>
  );
}
