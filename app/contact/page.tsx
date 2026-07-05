import { LeadForm } from "@/components/LeadForm";
import { PageHero } from "@/components/PageHero";

export const metadata = {
  title: "お問い合わせ",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="育成課題や組織課題について相談する。"
        description="現状の課題、対象者、検討時期が明確でなくても構いません。内容を確認し、担当者からご連絡します。"
      />
      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className="text-2xl font-semibold text-ink">相談できる内容</h2>
            <ul className="mt-6 grid gap-3 text-ink/72">
              {["管理職育成の見直し", "若手社員の離職防止", "オンボーディング改善", "組織開発ワークショップ", "セミナーや資料に関する質問"].map((item) => (
                <li key={item} className="rounded-md bg-sage/45 px-4 py-3">{item}</li>
              ))}
            </ul>
          </div>
          <LeadForm formType="contact" />
        </div>
      </section>
    </>
  );
}
