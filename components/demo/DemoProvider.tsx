"use client";

import {
  createContext,
  type ReactNode,
  useContext,
  useMemo,
  useReducer,
} from "react";
import { analytics as initialAnalytics } from "@/lib/mock-data/analytics";
import { appointments as initialAppointments } from "@/lib/mock-data/appointments";
import { barbers as initialBarbers } from "@/lib/mock-data/barbers";
import { clients as initialClients, visits as initialVisits } from "@/lib/mock-data/clients";
import { services as initialServices } from "@/lib/mock-data/services";
import {
  addMinutes,
  canTransition,
  completeVisitForClient,
  createVisitFromAppointment,
  hasScheduleConflict,
} from "@/lib/demo/logic";
import type {
  AnalyticsSnapshot,
  Appointment,
  AppointmentLifecycleStatus,
  Barber,
  Client,
  DemoToast,
  Service,
  ShopSettingsDemo,
  SupportedLocale,
  Visit,
} from "@/types/domain";

type AppointmentInput = {
  clientId: string;
  newClientName?: string;
  newClientPhone?: string;
  serviceId: string;
  barberId: string;
  date: string;
  time: string;
  price: number;
  notes: string;
};

type RescheduleInput = {
  appointmentId: string;
  barberId: string;
  date: string;
  time: string;
};

type ClientInput = {
  fullName: string;
  phone: string;
  preferredLanguage: SupportedLocale;
  preferredBarberId: string;
  preferredHaircut: string;
  notes: string;
};

type ServiceInput = {
  id?: string;
  nameUz: string;
  nameRu: string;
  categoryUz: string;
  categoryRu: string;
  durationMinutes: number;
  price: number;
};

type DemoState = {
  appointments: Appointment[];
  clients: Client[];
  services: Service[];
  barbers: Barber[];
  visits: Visit[];
  settings: ShopSettingsDemo;
  toasts: DemoToast[];
};

type DemoContextValue = DemoState & {
  analytics: AnalyticsSnapshot;
  addAppointment(input: AppointmentInput): { ok: true } | { ok: false; message: string };
  addClient(input: ClientInput): Client;
  updateAppointmentStatus(id: string, nextStatus: AppointmentLifecycleStatus): { ok: true } | { ok: false; message: string };
  rescheduleAppointment(input: RescheduleInput): { ok: true } | { ok: false; message: string };
  cancelAppointment(id: string, reason: string): void;
  addOrUpdateService(input: ServiceInput): void;
  toggleService(id: string): void;
  toggleBarber(id: string): void;
  updateSettings(settings: ShopSettingsDemo): void;
  dismissToast(id: string): void;
  showToast(message: string, tone?: DemoToast["tone"]): void;
};

type Action =
  | { type: "ADD_APPOINTMENT"; appointment: Appointment; client?: Client; toast: DemoToast }
  | { type: "ADD_CLIENT"; client: Client; toast: DemoToast }
  | { type: "UPDATE_APPOINTMENT"; appointment: Appointment; toast: DemoToast; client?: Client; visit?: Visit }
  | { type: "UPDATE_SERVICE"; service: Service; toast: DemoToast }
  | { type: "TOGGLE_SERVICE"; serviceId: string; toast: DemoToast }
  | { type: "TOGGLE_BARBER"; barberId: string; toast: DemoToast }
  | { type: "UPDATE_SETTINGS"; settings: ShopSettingsDemo; toast: DemoToast }
  | { type: "ADD_TOAST"; toast: DemoToast }
  | { type: "DISMISS_TOAST"; id: string };

const DemoContext = createContext<DemoContextValue | null>(null);

const initialState: DemoState = {
  appointments: initialAppointments,
  clients: initialClients,
  services: initialServices,
  barbers: initialBarbers,
  visits: initialVisits,
  settings: {
    shopName: "BARBER KOZIM",
    phone: "+998 90 777 12 12",
    address: "Qo'qon, Mustaqillik ko'chasi",
    weekdayHours: "09:00 - 20:00",
    weekendHours: "10:00 - 18:00",
    defaultLanguage: "uz",
    loyaltyThreshold: 500,
  },
  toasts: [],
};

function reducer(state: DemoState, action: Action): DemoState {
  switch (action.type) {
    case "ADD_APPOINTMENT":
      return {
        ...state,
        clients: action.client ? [...state.clients, action.client] : state.clients,
        appointments: [...state.appointments, action.appointment],
        toasts: pushToast(state.toasts, action.toast),
      };
    case "ADD_CLIENT":
      return {
        ...state,
        clients: [...state.clients, action.client],
        toasts: pushToast(state.toasts, action.toast),
      };
    case "UPDATE_APPOINTMENT":
      return {
        ...state,
        appointments: state.appointments.map((appointment) =>
          appointment.id === action.appointment.id ? action.appointment : appointment,
        ),
        clients: action.client
          ? state.clients.map((client) => (client.id === action.client?.id ? action.client : client))
          : state.clients,
        visits: action.visit ? [...state.visits, action.visit] : state.visits,
        toasts: pushToast(state.toasts, action.toast),
      };
    case "UPDATE_SERVICE":
      return {
        ...state,
        services: action.service.id
          ? state.services.some((service) => service.id === action.service.id)
            ? state.services.map((service) => (service.id === action.service.id ? action.service : service))
            : [...state.services, action.service]
          : state.services,
        toasts: pushToast(state.toasts, action.toast),
      };
    case "TOGGLE_SERVICE":
      return {
        ...state,
        services: state.services.map((service) =>
          service.id === action.serviceId
            ? { ...service, status: service.status === "ACTIVE" ? "INACTIVE" : "ACTIVE" }
            : service,
        ),
        toasts: pushToast(state.toasts, action.toast),
      };
    case "TOGGLE_BARBER":
      return {
        ...state,
        barbers: state.barbers.map((barber) =>
          barber.id === action.barberId
            ? { ...barber, status: barber.status === "ACTIVE" ? "INACTIVE" : "ACTIVE" }
            : barber,
        ),
        toasts: pushToast(state.toasts, action.toast),
      };
    case "UPDATE_SETTINGS":
      return { ...state, settings: action.settings, toasts: pushToast(state.toasts, action.toast) };
    case "ADD_TOAST":
      return { ...state, toasts: pushToast(state.toasts, action.toast) };
    case "DISMISS_TOAST":
      return { ...state, toasts: state.toasts.filter((toast) => toast.id !== action.id) };
    default:
      return state;
  }
}

export function DemoProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const value = useMemo<DemoContextValue>(() => {
    function makeToast(message: string, tone: DemoToast["tone"] = "success"): DemoToast {
      return { id: `toast-${Date.now()}-${Math.random().toString(16).slice(2)}`, tone, message };
    }

    function showToast(message: string, tone: DemoToast["tone"] = "success") {
      dispatch({ type: "ADD_TOAST", toast: makeToast(message, tone) });
    }

    function addAppointment(input: AppointmentInput) {
      let clientId = input.clientId;
      let newClient: Client | undefined;

      if (input.clientId === "new") {
        if (!input.newClientName || !input.newClientPhone) {
          return { ok: false as const, message: "Mijoz ismi va telefoni kerak" };
        }
        clientId = `client-${Date.now()}`;
        newClient = {
          id: clientId,
          fullName: input.newClientName,
          phone: input.newClientPhone,
          preferredLanguage: "uz",
          preferredBarberId: input.barberId,
          totalVisits: 0,
          totalSpending: { amount: 0, currency: "UZS" },
          loyaltyPoints: 0,
          lastVisitAt: "2026-01-01T09:00:00+05:00",
          nextRecommendedVisitAt: `${input.date}T${input.time}:00+05:00`,
          notes: "",
          preferredHaircut: "",
        };
      }

      const service = state.services.find((item) => item.id === input.serviceId);
      if (!service) {
        return { ok: false as const, message: "Xizmat tanlanmadi" };
      }

      const startAt = `${input.date}T${input.time}:00+05:00`;
      const endAt = addMinutes(startAt, service.durationMinutes);
      const appointment: Appointment = {
        id: `apt-${Date.now()}`,
        clientId,
        barberId: input.barberId,
        serviceId: input.serviceId,
        status: "PENDING",
        source: "STAFF",
        startAt,
        endAt,
        price: { amount: input.price, currency: "UZS" },
        notes: input.notes,
      };

      if (hasScheduleConflict(state.appointments, appointment)) {
        return { ok: false as const, message: "Bu vaqtda usta band" };
      }

      dispatch({
        type: "ADD_APPOINTMENT",
        appointment,
        client: newClient,
        toast: makeToast("Yangi yozuv qo'shildi"),
      });
      return { ok: true as const };
    }

    function addClient(input: ClientInput) {
      const client: Client = {
        id: `client-${Date.now()}`,
        fullName: input.fullName,
        phone: input.phone,
        preferredLanguage: input.preferredLanguage,
        preferredBarberId: input.preferredBarberId,
        totalVisits: 0,
        totalSpending: { amount: 0, currency: "UZS" },
        loyaltyPoints: 0,
        lastVisitAt: "2026-01-01T09:00:00+05:00",
        nextRecommendedVisitAt: "2026-07-24T10:00:00+05:00",
        notes: input.notes,
        preferredHaircut: input.preferredHaircut,
      };
      dispatch({ type: "ADD_CLIENT", client, toast: makeToast("Mijoz qo'shildi") });
      return client;
    }

    function updateAppointmentStatus(id: string, nextStatus: AppointmentLifecycleStatus) {
      const appointment = state.appointments.find((item) => item.id === id);
      if (!appointment) {
        return { ok: false as const, message: "Yozuv topilmadi" };
      }
      if (!canTransition(appointment.status, nextStatus)) {
        return { ok: false as const, message: "Bu holatga o'tib bo'lmaydi" };
      }
      const updatedAppointment = { ...appointment, status: nextStatus };
      const client = state.clients.find((item) => item.id === appointment.clientId);
      const updatedClient = nextStatus === "COMPLETED" && client ? completeVisitForClient(client, appointment) : undefined;
      const visit = nextStatus === "COMPLETED" ? createVisitFromAppointment(appointment) : undefined;
      dispatch({
        type: "UPDATE_APPOINTMENT",
        appointment: updatedAppointment,
        client: updatedClient,
        visit,
        toast: makeToast(nextStatus === "COMPLETED" ? "Tashrif yakunlandi" : "Yozuv holati yangilandi"),
      });
      return { ok: true as const };
    }

    function rescheduleAppointment(input: RescheduleInput) {
      const appointment = state.appointments.find((item) => item.id === input.appointmentId);
      if (!appointment) {
        return { ok: false as const, message: "Yozuv topilmadi" };
      }
      const service = state.services.find((item) => item.id === appointment.serviceId);
      if (!service) {
        return { ok: false as const, message: "Xizmat topilmadi" };
      }
      const startAt = `${input.date}T${input.time}:00+05:00`;
      const endAt = addMinutes(startAt, service.durationMinutes);
      const updatedAppointment = { ...appointment, barberId: input.barberId, startAt, endAt };
      if (hasScheduleConflict(state.appointments, updatedAppointment, appointment.id)) {
        return { ok: false as const, message: "Bu vaqtda usta band" };
      }
      dispatch({
        type: "UPDATE_APPOINTMENT",
        appointment: updatedAppointment,
        toast: makeToast("Yozuv vaqti o'zgartirildi"),
      });
      return { ok: true as const };
    }

    function cancelAppointment(id: string, reason: string) {
      const appointment = state.appointments.find((item) => item.id === id);
      if (!appointment) {
        return;
      }
      dispatch({
        type: "UPDATE_APPOINTMENT",
        appointment: {
          ...appointment,
          status: "CANCELLED",
          notes: reason ? `${appointment.notes ?? ""} ${reason}`.trim() : appointment.notes,
        },
        toast: makeToast("Yozuv bekor qilindi", "info"),
      });
    }

    function addOrUpdateService(input: ServiceInput) {
      const service: Service = {
        id: input.id ?? `svc-${Date.now()}`,
        nameUz: input.nameUz,
        nameRu: input.nameRu,
        categoryUz: input.categoryUz,
        categoryRu: input.categoryRu,
        durationMinutes: input.durationMinutes,
        price: { amount: input.price, currency: "UZS" },
        status: "ACTIVE",
      };
      dispatch({ type: "UPDATE_SERVICE", service, toast: makeToast("Xizmat saqlandi") });
    }

    function toggleService(id: string) {
      dispatch({ type: "TOGGLE_SERVICE", serviceId: id, toast: makeToast("Xizmat holati o'zgardi", "info") });
    }

    function toggleBarber(id: string) {
      dispatch({ type: "TOGGLE_BARBER", barberId: id, toast: makeToast("Usta holati o'zgardi", "info") });
    }

    function updateSettings(settings: ShopSettingsDemo) {
      dispatch({ type: "UPDATE_SETTINGS", settings, toast: makeToast("Sozlamalar saqlandi") });
    }

    const analytics = buildAnalytics(state);

    return {
      ...state,
      analytics,
      addAppointment,
      addClient,
      updateAppointmentStatus,
      rescheduleAppointment,
      cancelAppointment,
      addOrUpdateService,
      toggleService,
      toggleBarber,
      updateSettings,
      dismissToast: (id) => dispatch({ type: "DISMISS_TOAST", id }),
      showToast,
    };
  }, [state]);

  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}

export function useDemo() {
  const context = useContext(DemoContext);
  if (!context) {
    throw new Error("useDemo must be used within DemoProvider");
  }
  return context;
}

function pushToast(toasts: DemoToast[], toast: DemoToast) {
  return [...toasts.slice(-2), toast];
}

function buildAnalytics(state: DemoState): AnalyticsSnapshot {
  const completedAppointments = state.appointments.filter((appointment) => appointment.status === "COMPLETED");
  const todayAppointments = state.appointments.filter((appointment) => appointment.startAt.startsWith("2026-07-10"));
  const completedRevenue = completedAppointments.reduce((sum, appointment) => sum + appointment.price.amount, 0);
  const dailyRevenue = todayAppointments
    .filter((appointment) => appointment.status !== "CANCELLED" && appointment.status !== "NO_SHOW")
    .reduce((sum, appointment) => sum + appointment.price.amount, 0);
  const average = completedAppointments.length ? Math.round(completedRevenue / completedAppointments.length) : 0;

  return {
    ...initialAnalytics,
    dailyRevenue: { amount: dailyRevenue, currency: "UZS" },
    weeklyRevenue: { amount: completedRevenue + 3280000, currency: "UZS" },
    monthlyRevenue: { amount: completedRevenue + 14250000, currency: "UZS" },
    appointmentCount: state.appointments.length,
    completedVisits: completedAppointments.length,
    cancellations: state.appointments.filter((appointment) => appointment.status === "CANCELLED").length,
    noShows: state.appointments.filter((appointment) => appointment.status === "NO_SHOW").length,
    averageCheck: { amount: average || 94000, currency: "UZS" },
  };
}
