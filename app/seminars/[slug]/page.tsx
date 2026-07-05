import { notFound } from "next/navigation";
import { LeadForm } from "@/components/LeadForm";
import { PageHero } from "@/components/PageHero";
import { seminars } from "@/lib/content";

export function generateStaticParams() {
  return seminars.map((seminar) => ({ slug: seminar.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const seminar = seminars.find((item) => item.slug === slug);
  return {
    title: seminar?.title || "セミナー詳細",
  };
}

export default async function SeminarDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const seminar = seminars.find((item) => item.slug === slug);

  if (!seminar) {
    notFound();
  }

  return (
    <>
      <PageHero eyebrow="Seminar" title={seminar.title} description={seminar.summary} />
      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-md border border-ink/10 p-6">
            <h2 className="text-2xl font-semibold text-ink">開催概要</h2>
            <dl className="mt-6 grid gap-4 text-sm">
              <Info label="日時" value={`${seminar.date} ${seminar.time}`} />
              <Info label="形式" value={seminar.format} />
              <Info label="対象" value={seminar.target} />
            </dl>
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-ink">セミナー申込</h2>
            <p className="mt-3 leading-7 text-ink/68">申込情報はHubSpotのContactとして登録され、セミナー運営担当が確認します。</p>
            <div className="mt-6">
              <LeadForm formType="seminar" seminarId={seminar.id} seminarTitle={seminar.title} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="font-semibold text-clay">{label}</dt>
      <dd className="mt-1 leading-7 text-ink/75">{value}</dd>
    </div>
  );
}
