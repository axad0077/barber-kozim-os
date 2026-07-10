import type { Barber, Client } from "@/types/domain";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { formatDate, formatMoney, getInitials } from "@/lib/format";

type ClientProfileHeaderProps = {
  client: Client;
  barber: Barber;
  dictionary: Dictionary;
  locale: "uz" | "ru";
};

export function ClientProfileHeader({ client, barber, dictionary, locale }: ClientProfileHeaderProps) {
  const average = client.totalVisits ? client.totalSpending.amount / client.totalVisits : 0;

  return (
    <section className="rounded-md bg-[#171513] p-5 text-[#f7f4ed] shadow-sm sm:p-6">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <div className="grid size-16 place-items-center rounded-md bg-[#c49a45] text-xl font-bold text-[#171513]">
            {getInitials(client.fullName)}
          </div>
          <div>
            <h2 className="text-2xl font-bold">{client.fullName}</h2>
            <p className="mt-1 text-sm text-[#d8d1c4]">{client.phone}</p>
          </div>
        </div>
        <div className="rounded-md border border-[#3b352c] bg-[#211f1b] px-4 py-3">
          <div className="text-xs uppercase tracking-[0.18em] text-[#c49a45]">
            {dictionary.clients.loyaltyPoints}
          </div>
          <div className="mt-1 text-3xl font-bold">{client.loyaltyPoints}</div>
        </div>
      </div>
      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Metric label={dictionary.clients.totalSpending} value={formatMoney(client.totalSpending, locale)} />
        <Metric
          label={dictionary.clients.averageCheck}
          value={formatMoney({ amount: average, currency: "UZS" }, locale)}
        />
        <Metric label={dictionary.clients.preferredBarber} value={barber.name} />
        <Metric label={dictionary.clients.lastVisit} value={formatDate(client.lastVisitAt, locale)} />
      </div>
    </section>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-[#3b352c] bg-[#211f1b] p-4">
      <div className="text-xs font-semibold text-[#9f9789]">{label}</div>
      <div className="mt-2 text-lg font-bold">{value}</div>
    </div>
  );
}
