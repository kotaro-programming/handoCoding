import { LeadForm } from "@/components/LeadForm";
import { PageHero } from "@/components/PageHero";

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
      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className="text-2xl font-semibold text-ink">資料に含まれる内容</h2>
            <ul className="mt-6 grid gap-3 text-ink/72">
              {["支援領域とサービス概要", "よくある育成課題と解決アプローチ", "導入までの進め方", "相談時に整理しておくとよい項目"].map((item) => (
                <li key={item} className="rounded-md bg-sage/45 px-4 py-3">{item}</li>
              ))}
            </ul>
          </div>
          <LeadForm formType="materials" />
        </div>
      </section>
    </>
  );
}
