import type { Metadata } from "next";
import { LockKeyhole } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { loginCustomer } from "@/lib/auth/actions";

export const metadata: Metadata = {
  title: "Sign in | COSMAS TECH",
  description: "COSMAS TECH customer sign in.",
};

export default function LoginPage() {
  return (
    <PageShell>
      <section className="px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-md rounded-3xl border border-white/[0.08] bg-[#111722] p-8 text-center">
          <LockKeyhole className="mx-auto text-blue-400" size={28} />
          <h1 className="mt-6 text-3xl font-semibold">Customer sign in</h1>
          <form action={loginCustomer} className="mt-7 space-y-4 text-left">
            <label className="block text-xs text-slate-400">Email
              <input name="email" type="email" required autoComplete="email" className="mt-2 w-full rounded-xl border border-white/10 bg-[#0b1018] px-4 py-3 text-sm text-white" />
            </label>
            <label className="block text-xs text-slate-400">Password
              <input name="password" type="password" required minLength={8} autoComplete="current-password" className="mt-2 w-full rounded-xl border border-white/10 bg-[#0b1018] px-4 py-3 text-sm text-white" />
            </label>
            <button type="submit" className="w-full rounded-xl bg-blue-500 px-5 py-4 text-sm font-semibold">Sign in</button>
          </form>
          <div className="mt-6 flex justify-between text-sm">
            <a href="/register" className="font-semibold text-blue-400">Create account</a>
            <a href="/forgot-password" className="text-slate-400 hover:text-white">Forgot password</a>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
