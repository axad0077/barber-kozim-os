import type { Appointment, Barber, Client, Service, SupportedLocale } from "@/types/domain";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { formatTime } from "@/lib/format";

type WeeklyCalendarProps = {
  appointments: Appointment[];
  clients: Client[];
  services: Service[];
  barbers: Barber[];
  dictionary: Dictionary;
  locale: SupportedLocale;
};

const weekDays = ["Du", "Se", "Ch", "Pa", "Ju", "Sh", "Ya"];

export function WeeklyCalendar({
  appointments,
  clients,
  services,
  barbers,
  dictionary,
  locale,
}: WeeklyCalendarProps) {
  return (
    <div className="overflow-x-auto rounded-md border border-[#e3dbce] bg-[#fffdf8] shadow-sm">
      <div className="grid min-w-[760px] grid-cols-7">
        {weekDays.map((day, index) => (
          <div key={day} className="min-h-52 border-r border-[#eee6d8] p-3 last:border-r-0">
            <div className="text-sm font-bold text-[#1d1c19]">{day}</div>
            <div className="mt-3 space-y-2">
              {appointments
                .filter((appointment) => new Date(appointment.startAt).getDay() === (index + 1) % 7)
                .slice(0, 3)
                .map((appointment) => {
                  const client = clients.find((item) => item.id === appointment.clientId);
                  const service = services.find((item) => item.id === appointment.serviceId);
                  const barber = barbers.find((item) => item.id === appointment.barberId);
                  if (!client || !service || !barber) {
                    return null;
                  }
                  return (
                    <div key={appointment.id} className="rounded-sm bg-[#f7f4ed] p-2">
                      <div className="text-xs font-bold text-[#9c7b35]">
                        {formatTime(appointment.startAt, locale)}
                      </div>
                      <div className="mt-1 truncate text-xs font-semibold text-[#1d1c19]">
                        {client.fullName}
                      </div>
                      <div className="truncate text-[11px] text-[#6e665a]">
                        {locale === "uz" ? service.nameUz : service.nameRu} · {barber.name}
                      </div>
                    </div>
                  );
                })}
              {!appointments.some((appointment) => new Date(appointment.startAt).getDay() === (index + 1) % 7) ? (
                <div className="text-xs text-[#9f9789]">{dictionary.common.empty}</div>
              ) : null}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
