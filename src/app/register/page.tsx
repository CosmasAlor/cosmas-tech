import type { Metadata } from "next";
import { UserPlus } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { registerCustomer } from "@/lib/auth/actions";
import { getSafeInternalRedirect } from "@/lib/auth/redirects";

export const metadata: Metadata = {
  title: "Create account | COSMAS TECH",
  description: "Create a COSMAS TECH customer account.",
};

export const instant = false;

export default async function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string | string[]; callbackUrl?: string | string[] }>;
}) {
  const params = await searchParams;
  const callbackUrl = getSafeInternalRedirect(params.callbackUrl);

  return (
    <PageShell>
      <section className="px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-md rounded-3xl border border-white/[0.08] bg-[#111722] p-7 text-center shadow-2xl shadow-black/20 sm:p-9">
          <UserPlus className="mx-auto text-blue-400" size={28} />
          <h1 className="mt-6 text-3xl font-semibold">Create an account</h1>
          <p className="mt-3 text-sm leading-6 text-slate-400">Set up your customer account to keep your service enquiries and account details together.</p>
          {params.error === "invalid" && (
            <div role="alert" className="mt-5 rounded-xl border border-red-400/20 bg-red-400/[0.06] px-4 py-3 text-left text-xs leading-5 text-red-200">
              Check your details and try again. Use a valid email address and a password of at least 10 characters.
            </div>
          )}
          {params.error === "exists" && (
            <div role="alert" className="mt-5 rounded-xl border border-amber-400/20 bg-amber-400/[0.06] px-4 py-3 text-left text-xs leading-5 text-amber-100">
              An account already exists for that email. Sign in or use the password reset page.
            </div>
          )}
          <form action={registerCustomer} className="mt-7 space-y-4 text-left">
            <input type="hidden" name="callbackUrl" value={callbackUrl} />
            <div className="grid grid-cols-2 gap-3">
              <label className="text-xs text-slate-400">First name<input name="firstName" required autoComplete="given-name" className="mt-2 w-full rounded-xl border border-white/10 bg-[#0b1018] px-4 py-3 text-sm text-white outline-none transition focus:border-blue-400" /></label>
              <label className="text-xs text-slate-400">Last name<input name="lastName" required autoComplete="family-name" className="mt-2 w-full rounded-xl border border-white/10 bg-[#0b1018] px-4 py-3 text-sm text-white outline-none transition focus:border-blue-400" /></label>
            </div>
            <label className="block text-xs text-slate-400">Email
              <input name="email" type="email" required autoComplete="email" className="mt-2 w-full rounded-xl border border-white/10 bg-[#0b1018] px-4 py-3 text-sm text-white outline-none transition focus:border-blue-400" />
            </label>
            <label className="block text-xs text-slate-400">Password
              <input name="password" type="password" required minLength={10} autoComplete="new-password" aria-describedby="password-requirement" className="mt-2 w-full rounded-xl border border-white/10 bg-[#0b1018] px-4 py-3 text-sm text-white outline-none transition focus:border-blue-400" />
            </label>
            <p id="password-requirement" className="text-xs leading-5 text-slate-500">Use at least 10 characters.</p>
            <button type="submit" className="w-full rounded-xl bg-blue-500 px-5 py-4 text-sm font-semibold transition hover:bg-blue-400">Create account</button>
          </form>
          <a href={`/login?callbackUrl=${encodeURIComponent(callbackUrl)}`} className="mt-6 inline-block text-sm font-semibold text-blue-400">Already have an account?</a>
        </div>
      </section>
    </PageShell>
  );
}
