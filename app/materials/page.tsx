import { LeadForm } from "@/components/LeadForm";
import { PageHero } from "@/components/PageHero";
import { ServiceVisual } from "@/components/CardVisuals";

export const metadata = {
  title: "資料請求",
};

export default function MaterialsPage() {
  return (
    <>
      <PageHero
        eyebrow="Materials"
        title="サービス資料で、支援内容と進め方を確認する。"
        description="管理職研修、オンボーディング、組織開発支援の概要と、導入検討時に確認すべき観点をまとめています。"
      />
      <section className="border-t border-white/10 bg-ink text-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 lg:grid-cols-[0.85fr_1.15fr] lg:py-20">
          <div>
            <div className="overflow-hidden rounded-md">
              <ServiceVisual index={1} />
            </div>
            <h2 className="mt-8 text-3xl font-semibold text-white">資料に含まれる内容</h2>
            <ul className="mt-6 grid border-y border-white/14">
              {["支援領域とサービス概要", "よくある育成課題と解決アプローチ", "導入までの進め方", "相談時に整理しておくとよい項目"].map((item) => (
                <li key={item} className="border-b border-white/14 py-4 text-white/70 last:border-b-0">{item}</li>
              ))}
            </ul>
          </div>
          <LeadForm formType="materials" />
        </div>
      </section>
    </>
  );
}
