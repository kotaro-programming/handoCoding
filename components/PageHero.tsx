type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-ink text-white">
      <div className="absolute inset-0 opacity-35 [background-image:radial-gradient(#ffffff_1px,transparent_1px)] [background-size:22px_22px]" />
      <div className="absolute right-[-8rem] top-10 h-72 w-72 rounded-full border border-white/20" />
      <div className="absolute right-20 top-28 h-2 w-2 rounded-full bg-clay" />
      <div className="absolute right-40 bottom-16 h-32 w-64 border border-white/15" />
      <div className="relative mx-auto max-w-6xl px-5 py-16 sm:py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">{eyebrow}</p>
        <h1 className="mt-5 max-w-5xl text-4xl font-semibold leading-[1.02] text-white sm:text-6xl">
          {title}
        </h1>
        <p className="mt-7 max-w-3xl text-base leading-8 text-white/62 sm:text-lg">{description}</p>
      </div>
    </section>
  );
}
