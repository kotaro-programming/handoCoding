import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { CTASection } from "@/components/CTASection";
import { featureCards, seminars, services } from "@/lib/content";

export default function HomePage() {
  return (
    <>
      <section className="bg-mist">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-[1.1fr_0.9fr] md:items-center lg:py-20">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-clay">Learning experience design</p>
            <h1 className="mt-5 text-4xl font-semibold leading-tight text-ink sm:text-6xl">
              社員が育ち、定着し、活躍するための体験を設計する。
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-9 text-ink/70">
              LumaWorksは、成長企業の管理職研修、若手育成、オンボーディング、組織開発を一連の社員体験として支援します。
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact" className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-ink px-5 font-semibold text-white transition hover:bg-moss">
                相談する
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/materials" className="inline-flex h-12 items-center justify-center rounded-md border border-ink/20 px-5 font-semibold text-ink transition hover:bg-white">
                資料請求
              </Link>
            </div>
          </div>
          <div className="rounded-md bg-white p-3 shadow-soft">
            <div className="relative aspect-[4/3] overflow-hidden rounded-md">
              <Image
                src="/images/lumaworks-hero.png"
                alt="人材育成ワークショップで対話するビジネスパーソン"
                fill
                priority
                sizes="(min-width: 768px) 45vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-x-4 bottom-4 flex flex-col justify-between rounded-md border border-white/55 bg-white/82 p-5 backdrop-blur">
                <div>
                  <p className="text-sm font-semibold text-clay">支援領域</p>
                  <div className="mt-4 grid gap-2 sm:grid-cols-2">
                    {["管理職育成", "若手定着", "オンボーディング", "組織開発"].map((item) => (
                      <div key={item} className="flex items-center gap-2 rounded-md bg-white px-3 py-2 text-sm font-semibold text-ink shadow-sm">
                        <CheckCircle2 className="h-5 w-5 text-moss" aria-hidden="true" />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <div className="grid gap-5 md:grid-cols-3">
            {featureCards.map((card) => {
              const Icon = card.icon;
              return (
                <article key={card.title} className="rounded-md border border-ink/10 p-6">
                  <Icon className="h-7 w-7 text-clay" aria-hidden="true" />
                  <h2 className="mt-5 text-xl font-semibold text-ink">{card.title}</h2>
                  <p className="mt-3 leading-7 text-ink/68">{card.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-mist">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-clay">Services</p>
              <h2 className="mt-3 text-3xl font-semibold text-ink">成長企業の育成課題に向き合うサービス</h2>
            </div>
            <Link href="/services" className="font-semibold text-clay hover:text-ink">サービス一覧へ</Link>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {services.map((service) => (
              <article key={service.title} className="rounded-md bg-white p-6 shadow-sm">
                <h3 className="text-xl font-semibold text-ink">{service.title}</h3>
                <p className="mt-3 leading-7 text-ink/68">{service.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-clay">Seminars</p>
              <h2 className="mt-3 text-3xl font-semibold text-ink">開催予定のセミナー</h2>
            </div>
            <Link href="/seminars" className="font-semibold text-clay hover:text-ink">セミナー一覧へ</Link>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {seminars.map((seminar) => (
              <Link key={seminar.id} href={`/seminars/${seminar.slug}`} className="rounded-md border border-ink/10 p-5 transition hover:border-clay hover:shadow-soft">
                <p className="text-sm font-semibold text-moss">{seminar.date} / {seminar.format}</p>
                <h3 className="mt-3 text-lg font-semibold leading-7 text-ink">{seminar.title}</h3>
                <p className="mt-3 text-sm leading-6 text-ink/65">{seminar.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
