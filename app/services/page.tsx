import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CTASection } from "@/components/CTASection";
import { ServiceVisual } from "@/components/CardVisuals";
import { PageHero } from "@/components/PageHero";
import { services } from "@/lib/content";

export const metadata = {
  title: "サービス紹介",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="育成課題を、現場の行動と組織の仕組みに接続する。"
        description="管理職研修、若手育成、オンボーディング設計、組織開発ワークショップを、企業ごとの課題に合わせて組み合わせます。"
      />
      <section className="border-t border-white/10 bg-ink text-white">
        <div className="mx-auto max-w-6xl px-5 py-16 lg:py-20">
          <div className="grid gap-8">
            {services.map((service, index) => (
              <article key={service.title} className="grid overflow-hidden border-y border-white/14 py-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
                <div className="overflow-hidden rounded-md">
                  <ServiceVisual index={index} />
                </div>
                <div className="pt-7 lg:px-10 lg:pt-0">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-clay">{String(index + 1).padStart(2, "0")}</p>
                  <h2 className="mt-4 text-4xl font-semibold leading-tight text-white">{service.title}</h2>
                  <p className="mt-5 max-w-xl leading-8 text-white/62">{service.description}</p>
                  <ul className="mt-7 grid gap-3">
                  {service.points.map((point) => (
                    <li key={point} className="border-t border-white/14 py-3 text-sm font-semibold text-white/78">
                      {point}
                    </li>
                  ))}
                </ul>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link href="/materials" className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-white px-5 font-semibold text-ink transition hover:bg-sage">
              サービス資料を請求
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/contact" className="inline-flex h-12 items-center justify-center rounded-md border border-white/22 px-5 font-semibold text-white transition hover:bg-white/10">
              個別に相談する
            </Link>
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
