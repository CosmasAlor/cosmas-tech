type PageHeroProps = {
  eyebrow: string;
  title: string;
  accent: string;
  description: string;
};

export function PageHero({ eyebrow, title, accent, description }: PageHeroProps) {
  return (
    <section className="px-5 py-20 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <div className="mb-6 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.23em] text-blue-400">
            <span className="h-px w-9 bg-blue-500" />
            {eyebrow}
          </div>
          <h1 className="text-5xl font-semibold leading-[1.05] tracking-[-0.055em] sm:text-7xl">
            {title} <span className="text-blue-400">{accent}</span>
          </h1>
          <p className="mt-7 max-w-2xl text-base leading-8 text-slate-400">{description}</p>
        </div>
      </div>
    </section>
  );
}
