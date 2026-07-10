"use client";

import Link from "next/link";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { withLocale } from "@/lib/i18n/dictionaries";
import type { SupportedLocale } from "@/types/domain";

type MobileBottomNavProps = {
  dictionary: Dictionary;
  locale: SupportedLocale;
  activePath: string;
};

export function MobileBottomNav({ dictionary, locale, activePath }: MobileBottomNavProps) {
  const navItems = [
    { href: "/dashboard", label: dictionary.nav.dashboard, mark: "BH" },
    { href: "/appointments", label: dictionary.nav.appointments, mark: "YZ" },
    { href: "/clients", label: dictionary.nav.clients, mark: "MJ" },
    { href: "/analytics", label: dictionary.nav.analytics, mark: "TA" },
    { href: "/settings", label: dictionary.nav.settings, mark: "SZ" },
  ];

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-[#ded6c8] bg-[#fffdf8] px-2 pb-3 pt-2 shadow-[0_-16px_32px_rgba(29,28,25,0.08)] lg:hidden"
      aria-label={dictionary.nav.dashboard}
    >
      {navItems.map((item) => {
        const active = activePath === item.href;
        return (
          <Link
            key={item.href}
            href={withLocale(item.href, locale)}
            className={`flex min-h-14 flex-col items-center justify-center gap-1 rounded-md text-[11px] font-semibold transition ${
              active ? "bg-[#171513] text-[#f7f4ed]" : "text-[#5d5548] hover:bg-[#f1eadc]"
            }`}
          >
            <span className={active ? "text-[#c49a45]" : "text-[#9c7b35]"}>{item.mark}</span>
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
