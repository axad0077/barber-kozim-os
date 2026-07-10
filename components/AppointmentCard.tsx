import type { Appointment, Barber, Client, Service } from "@/types/domain";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { formatMoney, formatTime } from "@/lib/format";
import { AppointmentStatusBadge } from "@/components/AppointmentStatusBadge";

type AppointmentCardProps = {
  appointment: Appointment;
  client: Client;
  barber: Barber;
  service: Service;
  dictionary: Dictionary;
  locale: "uz" | "ru";
};

export function AppointmentCard({
  appointment,
  client,
  barber,
  service,
  dictionary,
  locale,
}: AppointmentCardProps) {
  return (
    <article className="w-full min-w-0 rounded-md border border-[#e3dbce] bg-[#fffdf8] p-4 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="text-sm font-semibold text-[#9c7b35]">
            {formatTime(appointment.startAt, locale)} - {formatTime(appointment.endAt, locale)}
          </div>
          <h3 className="mt-1 text-lg font-bold text-[#1d1c19]">{client.fullName}</h3>
          <p className="mt-1 text-sm text-[#6e665a]">
            {locale === "uz" ? service.nameUz : service.nameRu} · {barber.name}
          </p>
        </div>
        <AppointmentStatusBadge
          status={appointment.status}
          label={dictionary.appointmentStatus[appointment.status]}
        />
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#eee6d8] pt-4">
        <span className="text-sm font-semibold text-[#1d1c19]">
          {formatMoney(appointment.price, locale)}
        </span>
        <div className="flex flex-wrap gap-2">
          <button className="min-h-10 rounded-md bg-[#171513] px-3 text-sm font-semibold text-[#f7f4ed]">
            {dictionary.actions.markArrival}
          </button>
          <button className="min-h-10 rounded-md border border-[#ded6c8] px-3 text-sm font-semibold text-[#5d5548]">
            {dictionary.actions.reschedule}
          </button>
        </div>
      </div>
    </article>
  );
}
