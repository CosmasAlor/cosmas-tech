type PageHeroProps = {
  eyebrow: string;
  title: string;
  accent: string;
  description: string;
};

export function PageHero({ eyebrow, title, accent, description }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden px-5 pb-14 pt-16 sm:px-8 sm:pb-20 sm:pt-24">
      <div className="pointer-events-none absolute -right-32 -top-40 h-96 w-96 rounded-full bg-blue-600/[0.12] blur-[120px]" />
      <div className="relative mx-auto max-w-7xl">
        <div className="max-w-4xl">
          <div className="mb-6 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.23em] text-blue-400">
            <span className="h-px w-9 bg-blue-500" />
            {eyebrow}
          </div>
          <h1 className="max-w-4xl text-[clamp(2.75rem,6vw,5.25rem)] font-semibold leading-[1.02] tracking-[-0.055em]">
            {title} <span className="text-blue-400">{accent}</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-slate-400 sm:text-lg sm:leading-8">{description}</p>
        </div>
      </div>
    </section>
  );
}
