import Link from "next/link";
import { CalendarDays, Monitor } from "lucide-react";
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
      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl gap-5 px-5 py-16">
          {seminars.map((seminar) => (
            <Link key={seminar.id} href={`/seminars/${seminar.slug}`} className="grid gap-6 rounded-md border border-ink/10 p-6 transition hover:border-clay hover:shadow-soft md:grid-cols-[1fr_auto] md:items-center">
              <div>
                <h2 className="text-2xl font-semibold leading-tight text-ink">{seminar.title}</h2>
                <p className="mt-3 leading-7 text-ink/68">{seminar.summary}</p>
                <div className="mt-5 flex flex-wrap gap-3 text-sm font-medium text-ink/70">
                  <span className="inline-flex items-center gap-2 rounded-md bg-sage/50 px-3 py-2">
                    <CalendarDays className="h-4 w-4" aria-hidden="true" />
                    {seminar.date} {seminar.time}
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-md bg-sage/50 px-3 py-2">
                    <Monitor className="h-4 w-4" aria-hidden="true" />
                    {seminar.format}
                  </span>
                </div>
              </div>
              <span className="font-semibold text-clay">詳細を見る</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
