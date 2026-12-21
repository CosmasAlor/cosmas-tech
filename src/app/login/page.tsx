import type { Metadata } from "next";
import { LockKeyhole } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { loginCustomer } from "@/lib/auth/actions";
import { getSafeInternalRedirect } from "@/lib/auth/redirects";

export const metadata: Metadata = {
  title: "Sign in | COSMAS TECH",
  description: "COSMAS TECH customer sign in.",
};

export const instant = false;

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string | string[]; registered?: string | string[]; callbackUrl?: string | string[] }>;
}) {
  const params = await searchParams;
  const callbackUrl = getSafeInternalRedirect(params.callbackUrl);

  return (
    <PageShell>
      <section className="px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-md rounded-3xl border border-white/[0.08] bg-[#111722] p-8 text-center">
          <LockKeyhole className="mx-auto text-blue-400" size={28} />
          <h1 className="mt-6 text-3xl font-semibold">Customer sign in</h1>
          {params.error === "invalid" && (
            <div className="mt-5 rounded-xl border border-red-400/20 bg-red-400/[0.06] px-4 py-3 text-xs text-red-200">
              Invalid email or password.
            </div>
          )}
          {params.registered === "1" && (
            <div className="mt-5 rounded-xl border border-blue-400/20 bg-blue-400/[0.06] px-4 py-3 text-xs text-blue-200">
              Account created. Sign in to continue.
            </div>
          )}
          <form action={loginCustomer} className="mt-7 space-y-4 text-left">
            <input type="hidden" name="callbackUrl" value={callbackUrl} />
            <label className="block text-xs text-slate-400">Email
              <input name="email" type="email" required autoComplete="email" className="mt-2 w-full rounded-xl border border-white/10 bg-[#0b1018] px-4 py-3 text-sm text-white" />
            </label>
            <label className="block text-xs text-slate-400">Password
              <input name="password" type="password" required minLength={8} autoComplete="current-password" className="mt-2 w-full rounded-xl border border-white/10 bg-[#0b1018] px-4 py-3 text-sm text-white" />
            </label>
            <button type="submit" className="w-full rounded-xl bg-blue-500 px-5 py-4 text-sm font-semibold">Sign in</button>
          </form>
          <div className="mt-6 flex justify-between text-sm">
            <a href={`/register?callbackUrl=${encodeURIComponent(callbackUrl)}`} className="font-semibold text-blue-400">Create account</a>
            <a href="/forgot-password" className="text-slate-400 hover:text-white">Forgot password</a>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
