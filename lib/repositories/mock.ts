import { analytics } from "@/lib/mock-data/analytics";
import { appointments } from "@/lib/mock-data/appointments";
import { barbers } from "@/lib/mock-data/barbers";
import { clients, visits } from "@/lib/mock-data/clients";
import { services } from "@/lib/mock-data/services";
import type { BarberKozimRepository } from "@/lib/repositories/types";

export const mockRepository: BarberKozimRepository = {
  listAppointments: () => appointments,
  listBarbers: () => barbers,
  listClients: () => clients,
  listServices: () => services,
  listVisits: () => visits,
  getAnalytics: () => analytics,
  getClient: (id) => clients.find((client) => client.id === id),
};
