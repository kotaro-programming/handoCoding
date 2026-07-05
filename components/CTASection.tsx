import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ctaItems } from "@/lib/content";

export function CTASection() {
  return (
    <section className="border-t border-white/10 bg-ink text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-[1.05fr_0.95fr] md:items-end lg:py-20">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold">Next action</p>
          <h2 className="mt-4 max-w-2xl text-3xl font-semibold leading-tight sm:text-5xl">育成課題を、次の接点につなげる。</h2>
          <p className="mt-5 max-w-2xl leading-8 text-white/62">
            問い合わせ、資料請求、セミナー申込の入口を用意しています。検討状況に合う接点からご相談ください。
          </p>
        </div>
        <div className="grid divide-y divide-white/12 border-y border-white/12">
          {ctaItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="group flex min-h-16 items-center justify-between gap-4 py-4 font-semibold text-white transition hover:text-sage"
              >
                <span className="flex items-center gap-3">
                  <Icon className="h-5 w-5 text-clay" aria-hidden="true" />
                  {item.label}
                </span>
                <ArrowRight className="h-4 w-4 text-white/42 transition group-hover:translate-x-1 group-hover:text-clay" aria-hidden="true" />
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
