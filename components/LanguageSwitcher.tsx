"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { SupportedLocale } from "@/types/domain";

type LanguageSwitcherProps = {
  dictionary: Dictionary;
  locale: SupportedLocale;
};

export function LanguageSwitcher({ dictionary, locale }: LanguageSwitcherProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  function setLocale(nextLocale: SupportedLocale) {
    const params = new URLSearchParams(searchParams.toString());
    params.set("lang", nextLocale);
    router.push(`${pathname}?${params.toString()}`);
  }

  return (
    <div
      className="grid grid-cols-2 rounded-md border border-[#ded6c8] bg-[#fffdf8] p-1 shadow-sm"
      aria-label={dictionary.app.switchLanguage}
    >
      {(["uz", "ru"] as const).map((item) => (
        <button
          key={item}
          type="button"
          onClick={() => setLocale(item)}
          className={`min-h-10 rounded px-3 text-sm font-semibold transition ${
            locale === item ? "bg-[#171513] text-[#f7f4ed]" : "text-[#5d5548] hover:bg-[#f1eadc]"
          }`}
          aria-pressed={locale === item}
        >
          {item.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
