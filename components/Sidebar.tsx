"use client";

import Link from "next/link";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { withLocale } from "@/lib/i18n/dictionaries";
import type { SupportedLocale } from "@/types/domain";

type SidebarProps = {
  dictionary: Dictionary;
  locale: SupportedLocale;
  activePath: string;
};

export function Sidebar({ dictionary, locale, activePath }: SidebarProps) {
  const navItems = [
    { href: "/dashboard", label: dictionary.nav.dashboard, mark: "BH" },
    { href: "/appointments", label: dictionary.nav.appointments, mark: "YZ" },
    { href: "/clients", label: dictionary.nav.clients, mark: "MJ" },
    { href: "/services", label: dictionary.nav.services, mark: "XZ" },
    { href: "/barbers", label: dictionary.nav.barbers, mark: "US" },
    { href: "/analytics", label: dictionary.nav.analytics, mark: "TA" },
    { href: "/settings", label: dictionary.nav.settings, mark: "SZ" },
  ];

  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 border-r border-[#2d2923] bg-[#171513] text-[#f7f4ed] lg:flex lg:flex-col">
      <div className="px-7 py-7">
        <div className="text-xs font-semibold uppercase tracking-[0.28em] text-[#c49a45]">
          {dictionary.app.name}
        </div>
        <div className="mt-4 rounded-md border border-[#3b352c] bg-[#211f1b] p-4">
          <div className="text-sm text-[#d8d1c4]">{dictionary.app.owner}</div>
          <div className="mt-1 text-2xl font-semibold">Kokand</div>
        </div>
      </div>
      <nav className="flex-1 space-y-1 px-4" aria-label={dictionary.nav.dashboard}>
        {navItems.map((item) => {
          const active = activePath === item.href;
          return (
            <Link
              key={item.href}
              href={withLocale(item.href, locale)}
              className={`flex min-h-12 items-center gap-3 rounded-md px-3 text-sm font-medium transition ${
                active
                  ? "bg-[#c49a45] text-[#171513]"
                  : "text-[#d8d1c4] hover:bg-[#24211d] hover:text-white"
              }`}
            >
              <span
                className={`grid size-8 place-items-center rounded-sm text-[11px] font-bold ${
                  active ? "bg-[#171513] text-[#f7f4ed]" : "bg-[#2b2721] text-[#c49a45]"
                }`}
              >
                {item.mark}
              </span>
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="px-7 py-6 text-xs leading-5 text-[#9f9789]">
        {dictionary.settings.databaseNotice}
      </div>
    </aside>
  );
}
