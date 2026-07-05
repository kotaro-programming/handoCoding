import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";
import { navigation } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="border-t border-ink/10 bg-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 md:grid-cols-[1fr_auto]">
        <div>
          <BrandLogo />
          <p className="mt-3 max-w-xl text-sm leading-7 text-ink/65">
            成長企業の人材育成と組織開発を、社員体験の設計から支援します。
          </p>
        </div>
        <div className="grid grid-cols-2 gap-x-8 gap-y-3 text-sm text-ink/70 sm:grid-cols-3">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-ink">
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
