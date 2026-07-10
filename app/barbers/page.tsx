import { AppShell } from "@/components/AppShell";
import { BarberCard } from "@/components/BarberCard";
import { getDictionary, resolveLocale } from "@/lib/i18n/dictionaries";
import { mockRepository } from "@/lib/repositories/mock";

type BarbersPageProps = {
  searchParams: Promise<{ lang?: string | string[] }>;
};

export default async function BarbersPage({ searchParams }: BarbersPageProps) {
  const locale = resolveLocale((await searchParams).lang);
  const dictionary = getDictionary(locale);
  const barbers = mockRepository.listBarbers();
  const clients = mockRepository.listClients();

  return (
    <AppShell
      dictionary={dictionary}
      locale={locale}
      activePath="/barbers"
      title={dictionary.barbers.title}
      subtitle={dictionary.barbers.subtitle}
    >
      <section className="grid gap-4 xl:grid-cols-2">
        {barbers.map((barber) => (
          <BarberCard key={barber.id} barber={barber} clients={clients} dictionary={dictionary} locale={locale} />
        ))}
      </section>
    </AppShell>
  );
}
