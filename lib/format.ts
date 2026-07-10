import type { Money, SupportedLocale } from "@/types/domain";

const localeMap: Record<SupportedLocale, string> = {
  uz: "uz-Latn-UZ",
  ru: "ru-RU",
};

export function formatMoney(money: Money, locale: SupportedLocale = "uz") {
  return new Intl.NumberFormat(localeMap[locale], {
    style: "currency",
    currency: money.currency,
    maximumFractionDigits: 0,
  }).format(money.amount);
}

export function formatDate(value: string | Date, locale: SupportedLocale = "uz") {
  return new Intl.DateTimeFormat(localeMap[locale], {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(new Date(value));
}

export function formatTime(value: string | Date, locale: SupportedLocale = "uz") {
  return new Intl.DateTimeFormat(localeMap[locale], {
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}

export function getInitials(name: string) {
  return name
    .split(" ")
    .map((part) => part.at(0))
    .filter(Boolean)
    .join("")
    .slice(0, 2)
    .toUpperCase();
}
