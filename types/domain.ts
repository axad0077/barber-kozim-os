export type AppointmentLifecycleStatus =
  | "PENDING"
  | "CONFIRMED"
  | "ARRIVED"
  | "IN_PROGRESS"
  | "COMPLETED"
  | "CANCELLED"
  | "NO_SHOW";

export type SupportedLocale = "ru" | "uz";

export type PaymentStatus = "PENDING" | "PAID" | "REFUNDED" | "VOID";

export type BarberStatus = "ACTIVE" | "INACTIVE";

export type ServiceStatus = "ACTIVE" | "INACTIVE";

export type AppointmentSource = "STAFF" | "ONLINE" | "TELEGRAM";

export type Money = {
  amount: number;
  currency: "UZS";
};

export type Barber = {
  id: string;
  name: string;
  role: string;
  phone: string;
  rating: number;
  status: BarberStatus;
  avatarInitials: string;
  workHours: string;
  todayClientIds: string[];
  revenueToday: Money;
  specialties: string[];
};

export type Service = {
  id: string;
  nameUz: string;
  nameRu: string;
  categoryUz: string;
  categoryRu: string;
  durationMinutes: number;
  price: Money;
  status: ServiceStatus;
};

export type Client = {
  id: string;
  fullName: string;
  phone: string;
  preferredLanguage: SupportedLocale;
  preferredBarberId: string;
  totalVisits: number;
  totalSpending: Money;
  loyaltyPoints: number;
  lastVisitAt: string;
  nextRecommendedVisitAt: string;
  notes: string;
  preferredHaircut: string;
  futureAppointmentId?: string;
};

export type Appointment = {
  id: string;
  clientId: string;
  barberId: string;
  serviceId: string;
  status: AppointmentLifecycleStatus;
  source: AppointmentSource;
  startAt: string;
  endAt: string;
  price: Money;
  notes?: string;
};

export type Visit = {
  id: string;
  clientId: string;
  barberId: string;
  serviceId: string;
  appointmentId?: string;
  completedAt: string;
  finalPrice: Money;
  notes: string;
};

export type TopMetric = {
  id: string;
  label: string;
  value: number;
};

export type RevenuePoint = {
  label: string;
  amount: number;
};

export type AnalyticsSnapshot = {
  dailyRevenue: Money;
  weeklyRevenue: Money;
  monthlyRevenue: Money;
  appointmentCount: number;
  completedVisits: number;
  cancellations: number;
  noShows: number;
  averageCheck: Money;
  topServices: TopMetric[];
  topClients: TopMetric[];
  barberPerformance: TopMetric[];
  revenueSeries: RevenuePoint[];
};

export type ShopSettingsDemo = {
  shopName: string;
  phone: string;
  address: string;
  weekdayHours: string;
  weekendHours: string;
  defaultLanguage: SupportedLocale;
  loyaltyThreshold: number;
};

export type ToastTone = "success" | "error" | "info";

export type DemoToast = {
  id: string;
  tone: ToastTone;
  message: string;
};
