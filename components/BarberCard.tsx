import type { Barber, Client } from "@/types/domain";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { formatMoney } from "@/lib/format";

type BarberCardProps = {
  barber: Barber;
  clients: Client[];
  dictionary: Dictionary;
  locale: "uz" | "ru";
};

export function BarberCard({ barber, clients, dictionary, locale }: BarberCardProps) {
  const todayClients = clients.filter((client) => barber.todayClientIds.includes(client.id));

  return (
    <article className="rounded-md border border-[#e3dbce] bg-[#fffdf8] p-5 shadow-sm">
      <div className="flex items-start gap-4">
        <div className="grid size-14 place-items-center rounded-md bg-[#171513] text-sm font-bold text-[#c49a45]">
          {barber.avatarInitials}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-xl font-bold text-[#1d1c19]">{barber.name}</h3>
            <span className="rounded-sm bg-[#dff3e8] px-2.5 py-1 text-xs font-bold text-[#1f6b49]">
              {barber.status === "ACTIVE" ? dictionary.common.active : dictionary.common.inactive}
            </span>
          </div>
          <p className="mt-1 text-sm text-[#6e665a]">{barber.role}</p>
        </div>
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        <Metric label={dictionary.barbers.schedule} value={barber.workHours} />
        <Metric label={dictionary.common.revenue} value={formatMoney(barber.revenueToday, locale)} />
        <Metric label={dictionary.barbers.rating} value={barber.rating.toFixed(1)} />
      </div>
      <div className="mt-5">
        <div className="text-sm font-bold text-[#1d1c19]">{dictionary.barbers.todayClients}</div>
        <div className="mt-2 flex flex-wrap gap-2">
          {todayClients.length ? (
            todayClients.map((client) => (
              <span key={client.id} className="rounded-sm bg-[#f1eadc] px-2.5 py-1 text-xs font-semibold text-[#5d5548]">
                {client.fullName}
              </span>
            ))
          ) : (
            <span className="text-sm text-[#6e665a]">{dictionary.common.empty}</span>
          )}
        </div>
      </div>
    </article>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md bg-[#f7f4ed] p-3">
      <div className="text-xs font-semibold text-[#6e665a]">{label}</div>
      <div className="mt-1 text-sm font-bold text-[#1d1c19]">{value}</div>
    </div>
  );
}
