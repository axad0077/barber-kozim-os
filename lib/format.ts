import type { Money, SupportedLocale } from "@/types/domain";

const monthNames: Record<SupportedLocale, string[]> = {
  uz: ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avgust", "sentabr", "oktabr", "noyabr", "dekabr"],
  ru: ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"],
};

const weekdayNames: Record<SupportedLocale, string[]> = {
  uz: ["yakshanba", "dushanba", "seshanba", "chorshanba", "payshanba", "juma", "shanba"],
  ru: ["воскресенье", "понедельник", "вторник", "среда", "четверг", "пятница", "суббота"],
};

export function formatMoney(money: Money, locale: SupportedLocale = "uz") {
  void locale;

  return `${money.currency} ${formatNumber(money.amount)}`;
}

export function formatDate(value: string | Date, locale: SupportedLocale = "uz") {
  const date = new Date(value);
  return `${weekdayNames[locale][date.getDay()]}, ${date.getDate()}-${monthNames[locale][date.getMonth()]}`;
}

export function formatTime(value: string | Date, _locale: SupportedLocale = "uz") {
  void _locale;

  if (typeof value === "string") {
    return value.slice(11, 16);
  }

  return `${String(value.getHours()).padStart(2, "0")}:${String(value.getMinutes()).padStart(2, "0")}`;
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

export function formatNumber(value: number) {
  return String(Math.round(value)).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
