import { CTASection } from "@/components/CTASection";
import { PageHero } from "@/components/PageHero";
import { PrincipleIllustration } from "@/components/PrincipleIllustration";

export const metadata = {
  title: "会社紹介",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="研修を、社員体験の設計として捉える会社です。"
        description="LumaWorksは、管理職研修や新入社員研修から始まり、人材育成体系、1on1定着、オンボーディング、組織開発まで支援領域を広げてきました。"
      />
      <section className="border-t border-white/10 bg-ink text-white">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:py-20">
          <div className="border-y border-white/14 py-9">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold">Message</p>
            <h2 className="mt-4 text-4xl font-semibold leading-tight text-white sm:text-5xl">人が育つ環境は、設計できる。</h2>
          </div>
          <div className="space-y-5 text-base leading-8 text-white/62">
            <p>
              LumaWorksが大切にしているのは、研修を単発の学習機会で終わらせないことです。受講前に何を期待し、受講後にどのような実践へ移り、現場で誰が支えるのか。そこまで含めて設計します。
            </p>
            <p>
              代表の桐生彩乃は、人材開発サービスと組織開発コンサルティングの経験をもとに、成長企業の現場に残る育成支援を追求しています。
            </p>
          </div>
        </div>
      </section>
      <section className="border-t border-white/10 bg-ink text-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:py-20">
          <div className="h-72 border-y border-white/14 py-8 text-white">
            <PrincipleIllustration variant="growth" />
          </div>
          <div className="grid border-y border-white/14 md:grid-cols-3">
          {[
            ["従業員数", "約20名"],
            ["創業", "5年"],
            ["主な顧客", "100〜1000名規模の成長企業"],
          ].map(([label, value]) => (
            <div key={label} className="border-b border-white/14 py-6 md:border-b-0 md:border-r md:px-5 md:last:border-r-0">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-clay">{label}</p>
              <p className="mt-4 text-2xl font-semibold text-white">{value}</p>
            </div>
          ))}
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
