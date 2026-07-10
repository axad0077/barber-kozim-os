"use client";

import type { ReactNode } from "react";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { SupportedLocale } from "@/types/domain";
import { Header } from "@/components/Header";
import { MobileBottomNav } from "@/components/MobileBottomNav";
import { Sidebar } from "@/components/Sidebar";

type AppShellProps = {
  children: ReactNode;
  dictionary: Dictionary;
  locale: SupportedLocale;
  activePath: string;
  title: string;
  subtitle: string;
};

export function AppShell({
  children,
  dictionary,
  locale,
  activePath,
  title,
  subtitle,
}: AppShellProps) {
  return (
    <div className="min-h-screen bg-[#f7f4ed] text-[#1d1c19]">
      <Sidebar dictionary={dictionary} locale={locale} activePath={activePath} />
      <div className="min-h-screen pb-24 lg:pl-72 lg:pb-0">
        <Header dictionary={dictionary} locale={locale} title={title} subtitle={subtitle} />
        <main className="mx-auto w-full max-w-7xl px-4 pb-8 pt-4 sm:px-6 lg:px-8">{children}</main>
      </div>
      <MobileBottomNav dictionary={dictionary} locale={locale} activePath={activePath} />
    </div>
  );
}
