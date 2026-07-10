import type {
  Appointment,
  AppointmentLifecycleStatus,
  Barber,
  Client,
  Money,
  Service,
  Visit,
} from "@/types/domain";

export const terminalAppointmentStatuses: AppointmentLifecycleStatus[] = ["COMPLETED", "CANCELLED", "NO_SHOW"];

export const validTransitions: Record<AppointmentLifecycleStatus, AppointmentLifecycleStatus[]> = {
  PENDING: ["CONFIRMED", "CANCELLED"],
  CONFIRMED: ["ARRIVED", "CANCELLED", "NO_SHOW"],
  ARRIVED: ["IN_PROGRESS", "CANCELLED"],
  IN_PROGRESS: ["COMPLETED"],
  COMPLETED: [],
  CANCELLED: [],
  NO_SHOW: [],
};

export function canTransition(from: AppointmentLifecycleStatus, to: AppointmentLifecycleStatus) {
  return validTransitions[from].includes(to);
}

export function addMinutes(value: string, minutes: number) {
  const date = new Date(value);
  date.setMinutes(date.getMinutes() + minutes);
  return date.toISOString();
}

export function makeAppointmentDateTime(date: string, time: string) {
  return `${date}T${time}:00+05:00`;
}

export function hasScheduleConflict(
  appointments: Appointment[],
  candidate: Pick<Appointment, "barberId" | "startAt" | "endAt">,
  ignoreAppointmentId?: string,
) {
  const start = new Date(candidate.startAt).getTime();
  const end = new Date(candidate.endAt).getTime();

  return appointments.some((appointment) => {
    if (appointment.id === ignoreAppointmentId || terminalAppointmentStatuses.includes(appointment.status)) {
      return false;
    }

    if (appointment.barberId !== candidate.barberId) {
      return false;
    }

    const existingStart = new Date(appointment.startAt).getTime();
    const existingEnd = new Date(appointment.endAt).getTime();
    return start < existingEnd && end > existingStart;
  });
}

export function calculateExpectedRevenue(appointments: Appointment[]): Money {
  const amount = appointments
    .filter((appointment) => appointment.startAt.startsWith("2026-07-10"))
    .filter((appointment) => !["CANCELLED", "NO_SHOW"].includes(appointment.status))
    .reduce((total, appointment) => total + appointment.price.amount, 0);

  return { amount, currency: "UZS" };
}

export function calculateFreeSlots(appointments: Appointment[]) {
  const busy = appointments
    .filter((appointment) => appointment.startAt.startsWith("2026-07-10"))
    .filter((appointment) => !["CANCELLED", "NO_SHOW"].includes(appointment.status))
    .map((appointment) => appointment.startAt.slice(11, 16));
  const slots = ["09:00", "10:30", "12:00", "15:00", "16:20", "18:10", "19:00"];
  return slots.filter((slot) => !busy.includes(slot));
}

export function completeVisitForClient(client: Client, appointment: Appointment) {
  const points = Math.floor(appointment.price.amount / 10000) * 10;
  return {
    ...client,
    totalVisits: client.totalVisits + 1,
    totalSpending: {
      amount: client.totalSpending.amount + appointment.price.amount,
      currency: "UZS" as const,
    },
    loyaltyPoints: client.loyaltyPoints + points,
    lastVisitAt: appointment.endAt,
  };
}

export function createVisitFromAppointment(appointment: Appointment): Visit {
  return {
    id: `visit-${appointment.id}`,
    clientId: appointment.clientId,
    barberId: appointment.barberId,
    serviceId: appointment.serviceId,
    appointmentId: appointment.id,
    completedAt: appointment.endAt,
    finalPrice: appointment.price,
    notes: appointment.notes ?? "",
  };
}

export function findById<T extends { id: string }>(items: T[], id: string) {
  return items.find((item) => item.id === id);
}

export function getServiceName(service: Service, locale: "uz" | "ru") {
  return locale === "uz" ? service.nameUz : service.nameRu;
}

export function getServiceCategory(service: Service, locale: "uz" | "ru") {
  return locale === "uz" ? service.categoryUz : service.categoryRu;
}

export function getBarberSchedule(barber: Barber, appointments: Appointment[]) {
  return appointments.filter((appointment) => appointment.barberId === barber.id);
}
