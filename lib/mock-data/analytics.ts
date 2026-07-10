import type { AnalyticsSnapshot } from "@/types/domain";

export const analytics: AnalyticsSnapshot = {
  dailyRevenue: { amount: 520000, currency: "UZS" },
  weeklyRevenue: { amount: 3280000, currency: "UZS" },
  monthlyRevenue: { amount: 14250000, currency: "UZS" },
  appointmentCount: 18,
  completedVisits: 14,
  cancellations: 2,
  noShows: 1,
  averageCheck: { amount: 94000, currency: "UZS" },
  topServices: [
    { id: "svc-hair-beard", label: "Soch + soqol", value: 42 },
    { id: "svc-haircut", label: "Erkaklar soch turmagi", value: 36 },
    { id: "svc-full", label: "To'liq kompleks", value: 18 },
  ],
  topClients: [
    { id: "client-rustam", label: "Rustam Nabiyev", value: 2530000 },
    { id: "client-aziz", label: "Azizbek Karimov", value: 1760000 },
    { id: "client-sardor", label: "Sardor Tursunov", value: 990000 },
  ],
  barberPerformance: [
    { id: "barber-kozim", label: "Kozim aka", value: 74 },
    { id: "barber-javohir", label: "Javohir", value: 26 },
  ],
  revenueSeries: [
    { label: "Du", amount: 430000 },
    { label: "Se", amount: 510000 },
    { label: "Ch", amount: 470000 },
    { label: "Pa", amount: 620000 },
    { label: "Ju", amount: 520000 },
    { label: "Sh", amount: 730000 },
    { label: "Ya", amount: 0 },
  ],
};
