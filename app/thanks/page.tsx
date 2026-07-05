import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

export const metadata = {
  title: "送信完了",
};

const messages = {
  contact: "お問い合わせを受け付けました。",
  materials: "資料請求を受け付けました。",
  seminar: "セミナー申込を受け付けました。",
};

export default async function ThanksPage({ searchParams }: { searchParams: Promise<{ type?: string }> }) {
  const { type } = await searchParams;
  const message = messages[type as keyof typeof messages] || "送信を受け付けました。";

  return (
    <section className="bg-white">
      <div className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center px-5 py-20 text-center">
        <CheckCircle2 className="h-14 w-14 text-moss" aria-hidden="true" />
        <h1 className="mt-6 text-4xl font-semibold text-ink">{message}</h1>
        <p className="mt-5 leading-8 text-ink/68">
          内容を確認し、担当者からご連絡します。あわせて開催予定のセミナーやサービス資料もご覧いただけます。
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/" className="inline-flex h-12 items-center justify-center rounded-md bg-ink px-5 font-semibold text-white transition hover:bg-moss">
            トップへ戻る
          </Link>
          <Link href="/seminars" className="inline-flex h-12 items-center justify-center rounded-md border border-ink/20 px-5 font-semibold text-ink transition hover:bg-mist">
            セミナーを見る
          </Link>
        </div>
      </div>
    </section>
  );
}
