import { AppShell } from "@/components/AppShell";
import { ClientCard } from "@/components/ClientCard";
import { getDictionary, resolveLocale } from "@/lib/i18n/dictionaries";
import { mockRepository } from "@/lib/repositories/mock";

type ClientsPageProps = {
  searchParams: Promise<{ lang?: string | string[] }>;
};

export default async function ClientsPage({ searchParams }: ClientsPageProps) {
  const locale = resolveLocale((await searchParams).lang);
  const dictionary = getDictionary(locale);
  const clients = mockRepository.listClients();

  return (
    <AppShell
      dictionary={dictionary}
      locale={locale}
      activePath="/clients"
      title={dictionary.clients.title}
      subtitle={dictionary.clients.subtitle}
    >
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <label className="grid gap-2 text-sm font-bold text-[#5d5548] sm:w-96">
          {dictionary.common.search}
          <input className="min-h-12 rounded-md border-[#d8cfbf] bg-white" placeholder={dictionary.clients.title} />
        </label>
        <button className="min-h-12 rounded-md bg-[#171513] px-5 text-sm font-bold text-[#f7f4ed]">
          {dictionary.actions.addClient}
        </button>
      </div>
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {clients.map((client) => (
          <ClientCard key={client.id} client={client} dictionary={dictionary} locale={locale} />
        ))}
      </section>
    </AppShell>
  );
}
