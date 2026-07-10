"use client";

import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { SupportedLocale } from "@/types/domain";
import { formatDate } from "@/lib/format";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";

type HeaderProps = {
  dictionary: Dictionary;
  locale: SupportedLocale;
  title: string;
  subtitle: string;
};

export function Header({ dictionary, locale, title, subtitle }: HeaderProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-[#e3dbce] bg-[#f7f4ed]/95 px-4 py-4 backdrop-blur sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4">
        <div>
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9c7b35]">
            {formatDate("2026-07-10T12:00:00+05:00", locale)}
          </div>
          <h1 className="mt-1 text-2xl font-bold text-[#1d1c19] sm:text-3xl">
            {title}
          </h1>
          <p className="mt-1 max-w-2xl text-sm leading-6 text-[#6e665a]">{subtitle}</p>
        </div>
        <LanguageSwitcher dictionary={dictionary} locale={locale} />
      </div>
    </header>
  );
}
