import type { Metadata } from "next";
import "./globals.css";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: {
    default: "LumaWorks株式会社",
    template: "%s | LumaWorks株式会社",
  },
  description: "成長企業向けに管理職研修、若手育成、オンボーディング設計、組織開発を支援するLumaWorks株式会社のWebサイトです。",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja">
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
