import type { AnalyticsSnapshot, Appointment, Barber, Client, Service, Visit } from "@/types/domain";

export type BarberKozimRepository = {
  listAppointments(): Appointment[];
  listBarbers(): Barber[];
  listClients(): Client[];
  listServices(): Service[];
  listVisits(): Visit[];
  getAnalytics(): AnalyticsSnapshot;
  getClient(id: string): Client | undefined;
};
