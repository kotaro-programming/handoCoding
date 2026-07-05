"use client";

import Link from "next/link";
import { ArrowRight, Menu, X } from "lucide-react";
import { useState } from "react";
import { BrandLogo } from "@/components/BrandLogo";
import { navigation } from "@/lib/content";

export function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);

  function closeMenu() {
    setIsOpen(false);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-ink text-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-5">
        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label={isOpen ? "メニューを閉じる" : "メニューを開く"}
            aria-expanded={isOpen}
            onClick={() => setIsOpen((current) => !current)}
            className="inline-grid h-10 w-10 place-items-center rounded-md text-white transition hover:bg-white/[0.12]"
          >
            {isOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        <Link href="/" aria-label="LumaWorks トップページ" className="transition hover:opacity-80" onClick={closeMenu}>
          <BrandLogo tone="dark" />
        </Link>
        </div>
        <Link
          href="/contact"
          className="inline-flex h-10 items-center gap-2 rounded-md bg-white px-3 text-sm font-semibold text-ink transition hover:bg-sage sm:px-4"
        >
          お問い合わせ
          <ArrowRight className="hidden h-4 w-4 sm:block" aria-hidden="true" />
        </Link>
      </div>
      {isOpen && (
        <div className="border-t border-white/10 bg-ink">
          <nav className="mx-auto grid max-w-6xl gap-1 px-5 py-4">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className="flex min-h-12 items-center justify-between rounded-md px-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                {item.label}
                <ArrowRight className="h-4 w-4 text-clay" aria-hidden="true" />
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
