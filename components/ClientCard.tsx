import Link from "next/link";
import type { Client } from "@/types/domain";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { formatMoney, getInitials } from "@/lib/format";
import { withLocale } from "@/lib/i18n/dictionaries";

type ClientCardProps = {
  client: Client;
  dictionary: Dictionary;
  locale: "uz" | "ru";
};

export function ClientCard({ client, dictionary, locale }: ClientCardProps) {
  const average = client.totalVisits ? client.totalSpending.amount / client.totalVisits : 0;

  return (
    <Link
      href={withLocale(`/clients/${client.id}`, locale)}
      className="block rounded-md border border-[#e3dbce] bg-[#fffdf8] p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="flex items-start gap-3">
        <div className="grid size-12 shrink-0 place-items-center rounded-md bg-[#171513] text-sm font-bold text-[#c49a45]">
          {getInitials(client.fullName)}
        </div>
        <div className="min-w-0">
          <h3 className="truncate text-lg font-bold text-[#1d1c19]">{client.fullName}</h3>
          <p className="mt-1 text-sm text-[#6e665a]">{client.phone}</p>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2 text-sm">
        <div>
          <div className="font-bold text-[#1d1c19]">{client.totalVisits}</div>
          <div className="text-[#6e665a]">{dictionary.clients.totalVisits}</div>
        </div>
        <div>
          <div className="font-bold text-[#1d1c19]">{formatMoney({ amount: average, currency: "UZS" }, locale)}</div>
          <div className="text-[#6e665a]">{dictionary.clients.averageCheck}</div>
        </div>
        <div>
          <div className="font-bold text-[#1d1c19]">{client.loyaltyPoints}</div>
          <div className="text-[#6e665a]">{dictionary.common.points}</div>
        </div>
      </div>
    </Link>
  );
}
