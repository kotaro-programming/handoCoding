import { LeadForm } from "@/components/LeadForm";
import { PageHero } from "@/components/PageHero";
import { ServiceVisual } from "@/components/CardVisuals";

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
      <section className="border-t border-white/10 bg-ink text-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 lg:grid-cols-[0.85fr_1.15fr] lg:py-20">
          <div>
            <div className="overflow-hidden rounded-md">
              <ServiceVisual index={3} />
            </div>
            <h2 className="mt-8 text-3xl font-semibold text-white">相談できる内容</h2>
            <ul className="mt-6 grid border-y border-white/14">
              {["管理職育成の見直し", "若手社員の離職防止", "オンボーディング改善", "組織開発ワークショップ", "セミナーや資料に関する質問"].map((item) => (
                <li key={item} className="border-b border-white/14 py-4 text-white/70 last:border-b-0">{item}</li>
              ))}
            </ul>
          </div>
          <LeadForm formType="contact" />
        </div>
      </section>
    </>
  );
}
