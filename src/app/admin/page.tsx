import { auth } from "@/lib/auth/config";
import { PageShell } from "@/components/layout/page-shell";

export const instant = false;

export default async function AdminPage() {
  await auth();

  return (
    <PageShell>
      <section className="px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 text-[10px] font-semibold uppercase tracking-[0.23em] text-blue-400">Administration</div>
          <h1 className="text-4xl font-semibold">Administrator workspace</h1>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {["Customers", "Orders", "Payments", "Subscriptions", "Mikhmon", "Support"].map((item) => (
              <article key={item} className="rounded-3xl border border-white/[0.08] bg-[#111722] p-6">
                <h2 className="font-semibold">{item}</h2>
                <p className="mt-3 text-sm text-slate-500">Pending implementation</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
