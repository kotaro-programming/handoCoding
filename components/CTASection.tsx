import Link from "next/link";
import { ctaItems } from "@/lib/content";

export function CTASection() {
  return (
    <section className="bg-ink text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 md:grid-cols-[1.2fr_1fr] md:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold">Next action</p>
          <h2 className="mt-4 text-3xl font-semibold leading-tight">育成課題を、次の接点につなげる。</h2>
          <p className="mt-4 leading-8 text-white/72">
            問い合わせ、資料請求、セミナー申込の入口を用意しています。検討状況に合う接点からご相談ください。
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-3 md:grid-cols-1">
          {ctaItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex h-14 items-center justify-between rounded-md border border-white/18 px-4 font-semibold transition hover:bg-white hover:text-ink"
              >
                <span className="flex items-center gap-3">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
