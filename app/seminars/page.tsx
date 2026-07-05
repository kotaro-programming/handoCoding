import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CTASection } from "@/components/CTASection";
import { SeminarVisual } from "@/components/CardVisuals";
import { PageHero } from "@/components/PageHero";
import { seminars } from "@/lib/content";

export const metadata = {
  title: "セミナー一覧",
};

export default function SeminarsPage() {
  return (
    <>
      <PageHero
        eyebrow="Seminars"
        title="人事・育成担当者向けの実践セミナー。"
        description="管理職育成、若手定着、オンボーディング、1on1など、成長企業で起きやすい課題をテーマに開催しています。"
      />
      <section className="border-t border-white/10 bg-ink text-white">
        <div className="mx-auto grid max-w-6xl gap-4 px-5 py-16 md:grid-cols-3 lg:py-20">
          {seminars.map((seminar, index) => (
            <Link key={seminar.id} href={`/seminars/${seminar.slug}`} className="group overflow-hidden rounded-md bg-white text-ink transition hover:-translate-y-1 hover:shadow-[0_26px_70px_rgba(0,0,0,0.35)]">
              <SeminarVisual index={index} />
              <div className="p-5">
                <p className="text-sm font-semibold text-clay">{seminar.date} / {seminar.time}</p>
                <h2 className="mt-4 text-xl font-semibold leading-7 text-ink">{seminar.title}</h2>
                <div className="mt-6 flex items-center justify-between">
                  <span className="text-xs font-semibold text-ink/42">{seminar.format}</span>
                  <ArrowRight className="h-4 w-4 text-clay transition group-hover:translate-x-1" aria-hidden="true" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <CTASection />
    </>
  );
}
