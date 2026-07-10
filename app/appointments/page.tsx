import { AppShell } from "@/components/AppShell";
import { AppointmentCard } from "@/components/AppointmentCard";
import { AppointmentModal } from "@/components/AppointmentModal";
import { WeeklyCalendar } from "@/components/WeeklyCalendar";
import { getDictionary, resolveLocale } from "@/lib/i18n/dictionaries";
import { mockRepository } from "@/lib/repositories/mock";

type AppointmentsPageProps = {
  searchParams: Promise<{ lang?: string | string[] }>;
};

export default async function AppointmentsPage({ searchParams }: AppointmentsPageProps) {
  const locale = resolveLocale((await searchParams).lang);
  const dictionary = getDictionary(locale);
  const appointments = mockRepository.listAppointments();
  const clients = mockRepository.listClients();
  const services = mockRepository.listServices();
  const barbers = mockRepository.listBarbers();

  return (
    <AppShell
      dictionary={dictionary}
      locale={locale}
      activePath="/appointments"
      title={dictionary.appointments.title}
      subtitle={dictionary.appointments.subtitle}
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {[
            dictionary.actions.confirm,
            dictionary.actions.markArrival,
            dictionary.actions.start,
            dictionary.actions.completeVisit,
            dictionary.actions.reschedule,
            dictionary.actions.cancelAppointment,
            dictionary.actions.noShow,
          ].map((action) => (
            <button key={action} className="min-h-10 rounded-md border border-[#ded6c8] px-3 text-sm font-bold">
              {action}
            </button>
          ))}
        </div>
        <AppointmentModal
          labels={{
            open: dictionary.actions.addAppointment,
            title: dictionary.appointments.newAppointment,
            clientSearch: dictionary.appointments.clientSearch,
            serviceSelection: dictionary.appointments.serviceSelection,
            barberSelection: dictionary.appointments.barberSelection,
            dateTime: dictionary.appointments.dateTime,
            price: dictionary.common.price,
            notes: dictionary.common.notes,
            save: dictionary.common.save,
            cancel: dictionary.common.cancel,
          }}
          clients={clients}
          services={services}
          barbers={barbers}
          locale={locale}
        />
      </div>

      <section className="grid min-w-0 gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <div className="min-w-0">
          <h2 className="mb-3 text-xl font-bold text-[#1d1c19]">{dictionary.appointments.dailySchedule}</h2>
          <div className="space-y-3">
            {appointments
              .filter((appointment) => appointment.startAt.startsWith("2026-07-10"))
              .map((appointment) => (
                <AppointmentCard
                  key={appointment.id}
                  appointment={appointment}
                  client={clients.find((client) => client.id === appointment.clientId)!}
                  barber={barbers.find((barber) => barber.id === appointment.barberId)!}
                  service={services.find((service) => service.id === appointment.serviceId)!}
                  dictionary={dictionary}
                  locale={locale}
                />
              ))}
          </div>
        </div>
        <div className="min-w-0">
          <h2 className="mb-3 text-xl font-bold text-[#1d1c19]">{dictionary.appointments.weeklyCalendar}</h2>
          <WeeklyCalendar
            appointments={appointments}
            clients={clients}
            services={services}
            barbers={barbers}
            dictionary={dictionary}
            locale={locale}
          />
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <div className="rounded-md border border-[#e3dbce] bg-[#fffdf8] p-4">
              <div className="font-bold">{dictionary.appointments.rescheduleFlow}</div>
              <p className="mt-1 text-sm text-[#6e665a]">{dictionary.actions.reschedule}</p>
            </div>
            <div className="rounded-md border border-[#e3dbce] bg-[#fffdf8] p-4">
              <div className="font-bold">{dictionary.appointments.cancelFlow}</div>
              <p className="mt-1 text-sm text-[#6e665a]">{dictionary.actions.cancelAppointment}</p>
            </div>
            <div className="rounded-md border border-[#e3dbce] bg-[#fffdf8] p-4">
              <div className="font-bold">{dictionary.appointments.completeFlow}</div>
              <p className="mt-1 text-sm text-[#6e665a]">{dictionary.actions.completeVisit}</p>
            </div>
          </div>
        </div>
      </section>
    </AppShell>
  );
}
