import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CTASection } from "@/components/CTASection";
import { SeminarVisual, ServiceVisual } from "@/components/CardVisuals";
import { HeroSignalCanvas } from "@/components/HeroSignalCanvas";
import { PrincipleIllustration } from "@/components/PrincipleIllustration";
import { featureCards, seminars, services } from "@/lib/content";

const principleVariants = ["experience", "field", "growth"] as const;

export default function HomePage() {
  return (
    <>
      <section className="relative min-h-[calc(100vh-65px)] overflow-hidden bg-ink text-white">
        <HeroSignalCanvas />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(23,33,31,0.18),rgba(23,33,31,0.72)_48%,rgba(23,33,31,0.95)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />

        <div className="relative z-10 mx-auto flex min-h-[calc(100vh-65px)] max-w-6xl items-center px-5 py-16">
          <div className="max-w-5xl">
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-gold sm:text-sm">Learning experience design</p>
            <h1 className="mt-6 max-w-5xl text-5xl font-semibold leading-[0.96] text-white sm:text-7xl lg:text-8xl">
              育成を、
              <span className="block text-sage">事業の前進力に。</span>
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-8 text-white/72 sm:text-lg">
              管理職研修、オンボーディング、組織開発を、現場で続く体験として設計します。
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact" className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-white px-5 font-semibold text-ink transition hover:bg-sage">
                相談する
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/services" className="inline-flex h-12 items-center justify-center rounded-md border border-white/22 px-5 font-semibold text-white transition hover:bg-white/10">
                サービスを見る
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 bg-ink text-white">
        <div className="mx-auto max-w-6xl px-5 py-16 lg:py-20">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold">Design principles</p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight text-white sm:text-5xl">研修を、体験に変える。</h2>
          </div>

          <div className="mt-12 border-y border-white/14">
            {featureCards.map((card, index) => {
              return (
                <article key={card.title} className="grid gap-8 border-b border-white/14 py-9 last:border-b-0 md:grid-cols-[0.4fr_0.6fr] md:items-center">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.24em] text-clay">0{index + 1}</p>
                    <h3 className="mt-4 text-3xl font-semibold text-white">{card.title}</h3>
                    <p className="mt-4 max-w-sm text-base leading-7 text-white/58">{card.shortText}</p>
                  </div>
                  <div className="h-48 border-l border-white/14 pl-0 text-white md:h-56 md:pl-8">
                    <PrincipleIllustration variant={principleVariants[index]} />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 bg-ink text-white">
        <div className="mx-auto max-w-6xl px-5 py-16 lg:py-20">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold">Services</p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight text-white sm:text-5xl">課題別に、組み替える。</h2>
            </div>
            <Link href="/services" className="inline-flex items-center gap-2 font-semibold text-white transition hover:text-sage">
              サービス一覧へ
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {services.map((service, index) => (
              <Link key={service.title} href="/services" className="group overflow-hidden rounded-md bg-white text-ink transition hover:-translate-y-1 hover:shadow-[0_26px_70px_rgba(0,0,0,0.35)]">
                <ServiceVisual index={index} />
                <div className="grid gap-5 p-5 sm:grid-cols-[3rem_1fr]">
                  <p className="text-sm font-semibold text-clay">{String(index + 1).padStart(2, "0")}</p>
                  <div>
                    <h3 className="text-2xl font-semibold text-ink">{service.title}</h3>
                    <p className="mt-3 text-sm font-semibold text-ink/48">{service.points[0]}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink text-white">
        <div className="mx-auto max-w-6xl px-5 py-16 lg:py-20">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold">Seminars</p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight text-white sm:text-5xl">公開セッション。</h2>
            </div>
            <Link href="/seminars" className="inline-flex items-center gap-2 font-semibold text-white transition hover:text-sage">
              セミナー一覧へ
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {seminars.map((seminar, index) => (
              <Link
                key={seminar.id}
                href={`/seminars/${seminar.slug}`}
                className="group overflow-hidden rounded-md bg-white text-ink transition hover:-translate-y-1 hover:shadow-soft"
              >
                <SeminarVisual index={index} />
                <div className="p-5">
                  <p className="text-sm font-semibold text-clay">{seminar.date}</p>
                  <h3 className="mt-4 text-xl font-semibold leading-7 text-ink">{seminar.title}</h3>
                  <div className="mt-6 flex items-center justify-between">
                    <p className="text-xs font-semibold text-ink/42">{seminar.format}</p>
                    <ArrowRight className="h-4 w-4 text-clay transition group-hover:translate-x-1" aria-hidden="true" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
