import { AppShell } from "@/components/AppShell";
import { AppointmentCard } from "@/components/AppointmentCard";
import { StatCard } from "@/components/StatCard";
import { formatMoney } from "@/lib/format";
import { getDictionary, resolveLocale } from "@/lib/i18n/dictionaries";
import { mockRepository } from "@/lib/repositories/mock";

type DashboardPageProps = {
  searchParams: Promise<{ lang?: string | string[] }>;
};

export default async function DashboardPage({ searchParams }: DashboardPageProps) {
  const locale = resolveLocale((await searchParams).lang);
  const dictionary = getDictionary(locale);
  const appointments = mockRepository.listAppointments();
  const clients = mockRepository.listClients();
  const services = mockRepository.listServices();
  const barbers = mockRepository.listBarbers();
  const analytics = mockRepository.getAnalytics();
  const todayAppointments = appointments.filter((appointment) => appointment.startAt.startsWith("2026-07-10"));
  const unconfirmed = todayAppointments.filter((appointment) => appointment.status === "PENDING");
  const nextAppointment = todayAppointments.find((appointment) =>
    ["CONFIRMED", "ARRIVED", "IN_PROGRESS"].includes(appointment.status),
  );
  const quietClients = clients.filter((client) => new Date(client.lastVisitAt) < new Date("2026-06-01"));

  return (
    <AppShell
      dictionary={dictionary}
      locale={locale}
      activePath="/dashboard"
      title={dictionary.dashboard.greeting}
      subtitle={dictionary.dashboard.subtitle}
    >
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label={dictionary.dashboard.appointmentCount} value={String(todayAppointments.length)} tone="dark" />
        <StatCard
          label={dictionary.dashboard.expectedRevenue}
          value={formatMoney(analytics.dailyRevenue, locale)}
          detail={dictionary.common.today}
          tone="gold"
        />
        <StatCard label={dictionary.dashboard.freeSlots} value="4" detail="15:00, 16:20, 18:10, 19:00" />
        <StatCard label={dictionary.dashboard.unconfirmed} value={String(unconfirmed.length)} />
      </section>

      <section className="mt-6 grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-md border border-[#e3dbce] bg-[#fffdf8] p-5 shadow-sm">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-xl font-bold text-[#1d1c19]">{dictionary.dashboard.nextClient}</h2>
          </div>
          <div className="mt-4">
            {nextAppointment ? (
              <AppointmentCard
                appointment={nextAppointment}
                client={clients.find((client) => client.id === nextAppointment.clientId)!}
                barber={barbers.find((barber) => barber.id === nextAppointment.barberId)!}
                service={services.find((service) => service.id === nextAppointment.serviceId)!}
                dictionary={dictionary}
                locale={locale}
              />
            ) : null}
          </div>
        </div>

        <div className="rounded-md border border-[#e3dbce] bg-[#fffdf8] p-5 shadow-sm">
          <h2 className="text-xl font-bold text-[#1d1c19]">{dictionary.dashboard.quickActions}</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {[
              dictionary.actions.addAppointment,
              dictionary.actions.addClient,
              dictionary.actions.markArrival,
              dictionary.actions.completeVisit,
              dictionary.actions.reschedule,
              dictionary.actions.cancelAppointment,
            ].map((action) => (
              <button
                key={action}
                className="min-h-12 rounded-md border border-[#ded6c8] bg-[#f7f4ed] px-3 text-sm font-bold text-[#1d1c19] transition hover:bg-[#171513] hover:text-[#f7f4ed]"
              >
                {action}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-6 rounded-md border border-[#e3dbce] bg-[#fffdf8] p-5 shadow-sm">
        <h2 className="text-xl font-bold text-[#1d1c19]">{dictionary.dashboard.quietClients}</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {quietClients.map((client) => (
            <div key={client.id} className="rounded-md bg-[#f7f4ed] p-4">
              <div className="font-bold text-[#1d1c19]">{client.fullName}</div>
              <div className="mt-1 text-sm text-[#6e665a]">{client.phone}</div>
            </div>
          ))}
        </div>
      </section>
    </AppShell>
  );
}
