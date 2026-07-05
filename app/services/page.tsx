import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CTASection } from "@/components/CTASection";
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
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <div className="grid gap-5 md:grid-cols-2">
            {services.map((service) => (
              <article key={service.title} className="rounded-md border border-ink/10 p-6">
                <h2 className="text-2xl font-semibold text-ink">{service.title}</h2>
                <p className="mt-4 leading-8 text-ink/70">{service.description}</p>
                <ul className="mt-5 grid gap-3">
                  {service.points.map((point) => (
                    <li key={point} className="rounded-md bg-sage/45 px-4 py-3 text-sm font-medium text-ink/78">
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link href="/materials" className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-ink px-5 font-semibold text-white transition hover:bg-moss">
              サービス資料を請求
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/contact" className="inline-flex h-12 items-center justify-center rounded-md border border-ink/20 px-5 font-semibold text-ink transition hover:bg-mist">
              個別に相談する
            </Link>
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
