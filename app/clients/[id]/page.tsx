import { notFound } from "next/navigation";
import { AppShell } from "@/components/AppShell";
import { ClientProfileHeader } from "@/components/ClientProfileHeader";
import { formatDate, formatMoney } from "@/lib/format";
import { getDictionary, resolveLocale } from "@/lib/i18n/dictionaries";
import { mockRepository } from "@/lib/repositories/mock";

type ClientProfilePageProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ lang?: string | string[] }>;
};

export default async function ClientProfilePage({ params, searchParams }: ClientProfilePageProps) {
  const locale = resolveLocale((await searchParams).lang);
  const dictionary = getDictionary(locale);
  const { id } = await params;
  const client = mockRepository.getClient(id);
  const barbers = mockRepository.listBarbers();
  const visits = mockRepository.listVisits().filter((visit) => visit.clientId === id);
  const services = mockRepository.listServices();
  const appointments = mockRepository.listAppointments();

  if (!client) {
    notFound();
  }

  const barber = barbers.find((item) => item.id === client.preferredBarberId) ?? barbers[0];
  const futureAppointment = appointments.find((appointment) => appointment.id === client.futureAppointmentId);

  return (
    <AppShell
      dictionary={dictionary}
      locale={locale}
      activePath="/clients"
      title={client.fullName}
      subtitle={dictionary.clients.subtitle}
    >
      <ClientProfileHeader client={client} barber={barber} dictionary={dictionary} locale={locale} />
      <section className="mt-6 grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
        <div className="space-y-6">
          <div className="rounded-md border border-[#e3dbce] bg-[#fffdf8] p-5 shadow-sm">
            <h2 className="text-xl font-bold text-[#1d1c19]">{dictionary.clients.preferredHaircut}</h2>
            <p className="mt-3 text-sm leading-6 text-[#6e665a]">{client.preferredHaircut}</p>
            <h3 className="mt-5 text-sm font-bold text-[#1d1c19]">{dictionary.common.notes}</h3>
            <p className="mt-2 text-sm leading-6 text-[#6e665a]">{client.notes}</p>
          </div>
          <div className="rounded-md border border-[#e3dbce] bg-[#fffdf8] p-5 shadow-sm">
            <h2 className="text-xl font-bold text-[#1d1c19]">{dictionary.clients.beforeAfter}</h2>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="grid aspect-[3/4] place-items-center rounded-md bg-[#f1eadc] text-sm font-bold text-[#9c7b35]">
                {dictionary.clients.beforeAfter}
              </div>
              <div className="grid aspect-[3/4] place-items-center rounded-md bg-[#171513] text-sm font-bold text-[#c49a45]">
                {dictionary.clients.beforeAfter}
              </div>
            </div>
          </div>
        </div>
        <div className="space-y-6">
          <div className="rounded-md border border-[#e3dbce] bg-[#fffdf8] p-5 shadow-sm">
            <h2 className="text-xl font-bold text-[#1d1c19]">{dictionary.clients.futureAppointment}</h2>
            <p className="mt-3 text-sm text-[#6e665a]">
              {futureAppointment
                ? `${formatDate(futureAppointment.startAt, locale)} · ${formatMoney(futureAppointment.price, locale)}`
                : dictionary.common.empty}
            </p>
            <p className="mt-3 text-sm text-[#6e665a]">
              {dictionary.clients.nextRecommendedVisit}: {formatDate(client.nextRecommendedVisitAt, locale)}
            </p>
          </div>
          <div className="rounded-md border border-[#e3dbce] bg-[#fffdf8] p-5 shadow-sm">
            <h2 className="text-xl font-bold text-[#1d1c19]">{dictionary.clients.visitHistory}</h2>
            <div className="mt-4 space-y-3">
              {visits.map((visit) => {
                const service = services.find((item) => item.id === visit.serviceId);
                return (
                  <div key={visit.id} className="rounded-md bg-[#f7f4ed] p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="font-bold text-[#1d1c19]">
                        {service ? (locale === "uz" ? service.nameUz : service.nameRu) : dictionary.common.service}
                      </div>
                      <div className="text-sm font-bold text-[#9c7b35]">
                        {formatMoney(visit.finalPrice, locale)}
                      </div>
                    </div>
                    <p className="mt-1 text-sm text-[#6e665a]">{formatDate(visit.completedAt, locale)}</p>
                    <p className="mt-2 text-sm leading-6 text-[#6e665a]">{visit.notes}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </AppShell>
  );
}
