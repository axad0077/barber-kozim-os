"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { AppShell } from "@/components/AppShell";
import { useDemo } from "@/components/demo/DemoProvider";
import { Button } from "@/components/ui/Button";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { FormField } from "@/components/ui/FormField";
import { Modal } from "@/components/ui/Modal";
import { SearchInput } from "@/components/ui/SearchInput";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { formatDate, formatMoney, formatNumber, formatTime, getInitials } from "@/lib/format";
import { getDictionary, withLocale, type Dictionary } from "@/lib/i18n/dictionaries";
import {
  calculateExpectedRevenue,
  calculateFreeSlots,
  getServiceCategory,
  getServiceName,
} from "@/lib/demo/logic";
import type {
  Appointment,
  AppointmentLifecycleStatus,
  Barber,
  Client,
  Service,
  ShopSettingsDemo,
  SupportedLocale,
} from "@/types/domain";

type ScreenProps = {
  locale: SupportedLocale;
};

type AppointmentDialogState =
  | { open: false }
  | { open: true; clientId?: string; title?: string };

type RescheduleState =
  | { open: false }
  | { open: true; appointment: Appointment };

type CancelState =
  | { open: false }
  | { open: true; appointment: Appointment };

export function LoginScreen({ locale }: ScreenProps) {
  const dictionary = getDictionary(locale);
  const router = useRouter();
  const { showToast } = useDemo();
  const [phone, setPhone] = useState("+998 90 777 12 12");
  const [password, setPassword] = useState("");

  return (
    <main className="grid min-h-screen bg-[#151412] p-4 text-[#fffaf0] sm:p-8">
      <section className="mx-auto grid w-full max-w-5xl overflow-hidden rounded-2xl border border-[#3c3529] bg-[#211f1b] shadow-2xl lg:grid-cols-[1fr_420px]">
        <div className="flex min-h-[420px] flex-col justify-between p-6 sm:p-10">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.24em] text-[#c29a4a]">
              {dictionary.app.name}
            </p>
            <h1 className="mt-5 max-w-xl text-4xl font-black leading-tight sm:text-5xl">
              {dictionary.login.subtitle}
            </h1>
          </div>
          <div className="mt-10 grid gap-3 sm:grid-cols-3">
            <HeroMetric value="18" label={dictionary.dashboard.appointmentCount} />
            <HeroMetric value="520K" label={dictionary.dashboard.expectedRevenue} />
            <HeroMetric value="4" label={dictionary.dashboard.freeSlots} />
          </div>
        </div>
        <form
          className="bg-[#fffaf3] p-6 text-[#171513] sm:p-8"
          onSubmit={(event) => {
            event.preventDefault();
            showToast(dictionary.states.success);
            router.push(withLocale("/dashboard", locale));
          }}
        >
          <h2 className="text-2xl font-black">{dictionary.login.title}</h2>
          <div className="mt-8 grid gap-5">
            <FormField
              label={dictionary.login.phone}
              type="tel"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              placeholder="+998"
            />
            <FormField
              label={dictionary.login.password}
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
            <label className="flex min-h-12 items-center gap-3 text-sm font-bold text-[#5d5548]">
              <input type="checkbox" className="size-5 rounded border-[#d7cdbb] text-[#171513]" />
              {dictionary.login.remember}
            </label>
            <Button type="submit" tone="primary">
              {dictionary.login.submit}
            </Button>
          </div>
        </form>
      </section>
    </main>
  );
}

function HeroMetric({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-xl border border-[#3c3529] p-4">
      <div className="text-3xl font-black">{value}</div>
      <div className="mt-1 text-sm text-[#bdb4a6]">{label}</div>
    </div>
  );
}

export function DashboardScreen({ locale }: ScreenProps) {
  const dictionary = getDictionary(locale);
  const demo = useDemo();
  const [appointmentDialog, setAppointmentDialog] = useState<AppointmentDialogState>({ open: false });
  const todayAppointments = todaySortedAppointments(demo.appointments);
  const expectedRevenue = calculateExpectedRevenue(demo.appointments);
  const freeSlots = calculateFreeSlots(demo.appointments);
  const unconfirmed = todayAppointments.filter((appointment) => appointment.status === "PENDING");
  const currentAppointment = todayAppointments.find((appointment) =>
    ["ARRIVED", "IN_PROGRESS"].includes(appointment.status),
  );
  const nextAppointment = currentAppointment ?? todayAppointments.find((appointment) => appointment.status === "CONFIRMED");
  const overdueClients = demo.clients.filter((client) => new Date(client.lastVisitAt) < new Date("2026-06-01"));

  return (
    <AppShell
      dictionary={dictionary}
      locale={locale}
      activePath="/dashboard"
      title={dictionary.dashboard.greeting}
      subtitle={`${formatDate("2026-07-10T12:00:00+05:00", locale)} · ${dictionary.dashboard.currentTime}: 21:00`}
    >
      <div className="mb-5 flex justify-end">
        <Button tone="brass" onClick={() => setAppointmentDialog({ open: true })}>
          {dictionary.appointments.newAppointment}
        </Button>
      </div>
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <BigMetric label={dictionary.dashboard.appointmentCount} value={String(todayAppointments.length)} dark />
        <BigMetric label={dictionary.dashboard.expectedRevenue} value={formatMoney(expectedRevenue, locale)} brass />
        <BigMetric label={dictionary.dashboard.freeSlots} value={String(freeSlots.length)} detail={freeSlots.slice(0, 4).join(", ")} />
        <BigMetric label={dictionary.dashboard.unconfirmed} value={String(unconfirmed.length)} />
      </section>

      <section className="mt-6 grid gap-6 xl:grid-cols-[1.25fr_0.75fr]">
        <Panel title={dictionary.dashboard.todayTimeline}>
          <div className="space-y-3">
            {todayAppointments.map((appointment) => (
              <TimelineRow
                key={appointment.id}
                appointment={appointment}
                locale={locale}
                dictionary={dictionary}
                highlighted={appointment.id === nextAppointment?.id}
                onPrimary={() => setAppointmentDialog({ open: true, clientId: appointment.clientId })}
              />
            ))}
            <div className="rounded-xl border border-dashed border-[#d7cdbb] p-4">
              <div className="text-sm font-black text-[#171513]">{dictionary.dashboard.freeSlots}</div>
              <div className="mt-2 flex flex-wrap gap-2">
                {freeSlots.map((slot) => (
                  <span key={slot} className="rounded-full bg-[#efe5d2] px-3 py-1 text-xs font-black text-[#7a612d]">
                    {slot}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Panel>

        <div className="space-y-6">
          <Panel title={dictionary.dashboard.whatNext}>
            {nextAppointment ? (
              <div className="rounded-2xl bg-[#151412] p-5 text-[#fffaf0]">
                <div className="text-xs font-black uppercase tracking-[0.16em] text-[#c29a4a]">
                  {dictionary.dashboard.currentAppointment}
                </div>
                <ClientServiceLine appointment={nextAppointment} locale={locale} large />
              </div>
            ) : (
              <p className="text-sm text-[#6b6255]">{dictionary.dashboard.noCurrentAppointment}</p>
            )}
            <div className="mt-4 grid gap-3">
              {unconfirmed.slice(0, 2).map((appointment) => (
                <MiniAppointment key={appointment.id} appointment={appointment} locale={locale} dictionary={dictionary} />
              ))}
            </div>
          </Panel>

          <Panel title={dictionary.dashboard.contactClients}>
            <div className="space-y-2">
              {overdueClients.map((client) => (
                <Link
                  key={client.id}
                  href={withLocale(`/clients/${client.id}`, locale)}
                  className="flex min-h-12 items-center justify-between rounded-xl bg-[#f4ead8] px-4 text-sm font-black text-[#171513]"
                >
                  {client.fullName}
                  <span className="text-[#7a612d]">{client.phone}</span>
                </Link>
              ))}
            </div>
          </Panel>
        </div>
      </section>

      <section className="mt-6 grid gap-4 lg:grid-cols-3">
        <Panel title={dictionary.dashboard.recentClients}>
          <div className="space-y-2">
            {demo.clients.slice(0, 3).map((client) => (
              <ClientListRow key={client.id} client={client} locale={locale} />
            ))}
          </div>
        </Panel>
        <Panel title={dictionary.dashboard.loyaltyProgress}>
          <div className="space-y-3">
            {demo.clients.slice(0, 3).map((client) => (
              <ProgressRow key={client.id} label={client.fullName} value={client.loyaltyPoints} max={demo.settings.loyaltyThreshold} />
            ))}
          </div>
        </Panel>
        <Panel title={dictionary.dashboard.barberSummary}>
          <div className="space-y-2">
            {demo.barbers.map((barber) => (
              <div key={barber.id} className="flex items-center justify-between rounded-xl bg-[#f8f0e2] p-3">
                <span className="font-black">{barber.name}</span>
                <span className="text-sm font-black text-[#7a612d]">{formatMoney(barber.revenueToday, locale)}</span>
              </div>
            ))}
          </div>
        </Panel>
      </section>

      <AppointmentEditor
        open={appointmentDialog.open}
        initialClientId={appointmentDialog.open ? appointmentDialog.clientId : undefined}
        title={dictionary.appointments.newAppointment}
        locale={locale}
        dictionary={dictionary}
        onClose={() => setAppointmentDialog({ open: false })}
      />
    </AppShell>
  );
}

export function AppointmentsScreen({ locale }: ScreenProps) {
  const dictionary = getDictionary(locale);
  const demo = useDemo();
  const [appointmentDialog, setAppointmentDialog] = useState<AppointmentDialogState>({ open: false });
  const [reschedule, setReschedule] = useState<RescheduleState>({ open: false });
  const [cancelState, setCancelState] = useState<CancelState>({ open: false });

  return (
    <AppShell
      dictionary={dictionary}
      locale={locale}
      activePath="/appointments"
      title={dictionary.appointments.title}
      subtitle={dictionary.appointments.subtitle}
    >
      <div className="sticky top-[88px] z-10 mb-5 flex justify-end bg-[#f7f1e7]/90 py-2 backdrop-blur lg:static lg:bg-transparent lg:py-0">
        <Button tone="brass" onClick={() => setAppointmentDialog({ open: true })}>
          {dictionary.appointments.newAppointment}
        </Button>
      </div>

      <section className="grid gap-6 xl:grid-cols-[1fr_0.9fr]">
        <Panel title={dictionary.appointments.dailySchedule}>
          <div className="space-y-3">
            {todaySortedAppointments(demo.appointments).map((appointment) => (
              <InteractiveAppointmentCard
                key={appointment.id}
                appointment={appointment}
                locale={locale}
                dictionary={dictionary}
                onReschedule={() => setReschedule({ open: true, appointment })}
                onCancel={() => setCancelState({ open: true, appointment })}
                onRepeat={() => setAppointmentDialog({ open: true, clientId: appointment.clientId })}
              />
            ))}
          </div>
        </Panel>
        <Panel title={dictionary.appointments.weeklyCalendar}>
          <MobileAgenda appointments={demo.appointments} locale={locale} dictionary={dictionary} />
        </Panel>
      </section>

      <AppointmentEditor
        open={appointmentDialog.open}
        initialClientId={appointmentDialog.open ? appointmentDialog.clientId : undefined}
        title={dictionary.appointments.newAppointment}
        locale={locale}
        dictionary={dictionary}
        onClose={() => setAppointmentDialog({ open: false })}
      />
      <RescheduleEditor
        state={reschedule}
        dictionary={dictionary}
        onClose={() => setReschedule({ open: false })}
      />
      <ConfirmDialog
        open={cancelState.open}
        title={dictionary.actions.cancelAppointment}
        body={dictionary.appointments.cancelFlow}
        reasonLabel={dictionary.appointments.cancellationReason}
        confirmLabel={dictionary.actions.cancelAppointment}
        cancelLabel={dictionary.common.cancel}
        tone="danger"
        onClose={() => setCancelState({ open: false })}
        onConfirm={(reason) => {
          if (cancelState.open) {
            demo.cancelAppointment(cancelState.appointment.id, reason);
          }
          setCancelState({ open: false });
        }}
      />
    </AppShell>
  );
}

export function ClientsScreen({ locale }: ScreenProps) {
  const dictionary = getDictionary(locale);
  const demo = useDemo();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"all" | "loyal" | "not-returned">("all");
  const [open, setOpen] = useState(false);
  const filteredClients = demo.clients.filter((client) => {
    const matchesQuery = `${client.fullName} ${client.phone}`.toLowerCase().includes(query.toLowerCase());
    const matchesFilter =
      filter === "all" ||
      (filter === "loyal" && client.loyaltyPoints >= 300) ||
      (filter === "not-returned" && new Date(client.lastVisitAt) < new Date("2026-06-01"));
    return matchesQuery && matchesFilter;
  });

  return (
    <AppShell dictionary={dictionary} locale={locale} activePath="/clients" title={dictionary.clients.title} subtitle={dictionary.clients.subtitle}>
      <div className="mb-5 grid gap-3 lg:grid-cols-[1fr_auto_auto]">
        <SearchInput label={dictionary.common.search} value={query} onChange={setQuery} placeholder={dictionary.common.phone} />
        <select
          value={filter}
          onChange={(event) => setFilter(event.target.value as "all" | "loyal" | "not-returned")}
          className="min-h-12 rounded-xl border-[#d7cdbb] bg-white px-3 text-sm font-bold"
          aria-label={dictionary.clients.loyaltyFilter}
        >
          <option value="all">{dictionary.clients.allClients}</option>
          <option value="loyal">{dictionary.clients.loyalClients}</option>
          <option value="not-returned">{dictionary.clients.notReturned}</option>
        </select>
        <Button tone="brass" onClick={() => setOpen(true)}>
          {dictionary.clients.addClient}
        </Button>
      </div>
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filteredClients.map((client) => (
          <ClientTile key={client.id} client={client} locale={locale} dictionary={dictionary} />
        ))}
      </section>
      <ClientEditor open={open} locale={locale} dictionary={dictionary} onClose={() => setOpen(false)} />
    </AppShell>
  );
}

export function ClientProfileScreen({ locale, clientId }: ScreenProps & { clientId: string }) {
  const dictionary = getDictionary(locale);
  const demo = useDemo();
  const router = useRouter();
  const client = demo.clients.find((item) => item.id === clientId);
  const [appointmentDialog, setAppointmentDialog] = useState<AppointmentDialogState>({ open: false });

  if (!client) {
    return (
      <AppShell dictionary={dictionary} locale={locale} activePath="/clients" title={dictionary.states.emptyTitle} subtitle={dictionary.states.emptyBody}>
        <Button onClick={() => router.push(withLocale("/clients", locale))}>{dictionary.states.back}</Button>
      </AppShell>
    );
  }

  const barber = demo.barbers.find((item) => item.id === client.preferredBarberId) ?? demo.barbers[0];
  const visits = demo.visits.filter((visit) => visit.clientId === client.id);
  const average = client.totalVisits ? client.totalSpending.amount / client.totalVisits : 0;

  return (
    <AppShell dictionary={dictionary} locale={locale} activePath="/clients" title={client.fullName} subtitle={dictionary.clients.subtitle}>
      <div className="mb-4 flex flex-wrap gap-3">
        <Button onClick={() => router.push(withLocale("/clients", locale))}>{dictionary.states.back}</Button>
        <Button tone="brass" onClick={() => setAppointmentDialog({ open: true, clientId: client.id })}>
          {dictionary.appointments.repeatBooking}
        </Button>
      </div>
      <section className="rounded-2xl bg-[#151412] p-5 text-[#fffaf0] shadow-xl">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="grid size-16 place-items-center rounded-2xl bg-[#c29a4a] text-xl font-black text-[#151412]">
              {getInitials(client.fullName)}
            </div>
            <div>
              <h2 className="text-3xl font-black">{client.fullName}</h2>
              <p className="mt-1 text-sm text-[#d8d1c4]">{client.phone}</p>
            </div>
          </div>
          <StatusBadge label={`${client.loyaltyPoints} ${dictionary.common.points}`} status="ACTIVE" />
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <DarkMetric label={dictionary.clients.totalVisits} value={String(client.totalVisits)} />
          <DarkMetric label={dictionary.clients.totalSpending} value={formatMoney(client.totalSpending, locale)} />
          <DarkMetric label={dictionary.clients.averageCheck} value={formatMoney({ amount: average, currency: "UZS" }, locale)} />
          <DarkMetric label={dictionary.clients.preferredBarber} value={barber.name} />
        </div>
      </section>
      <section className="mt-6 grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
        <Panel title={dictionary.clients.preferredHaircut}>
          <p className="text-sm leading-6 text-[#5d5548]">{client.preferredHaircut}</p>
          <p className="mt-4 text-sm leading-6 text-[#5d5548]">{client.notes}</p>
          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="grid aspect-[3/4] place-items-center rounded-2xl bg-[#efe5d2] text-sm font-black text-[#7a612d]">
              {dictionary.clients.beforeAfter}
            </div>
            <div className="grid aspect-[3/4] place-items-center rounded-2xl bg-[#151412] text-sm font-black text-[#c29a4a]">
              {dictionary.clients.beforeAfter}
            </div>
          </div>
        </Panel>
        <Panel title={dictionary.clients.visitHistory}>
          <div className="space-y-3">
            {visits.map((visit) => {
              const service = demo.services.find((item) => item.id === visit.serviceId);
              return (
                <div key={visit.id} className="rounded-xl bg-[#f8f0e2] p-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-black">{service ? getServiceName(service, locale) : dictionary.common.service}</span>
                    <span className="font-black text-[#7a612d]">{formatMoney(visit.finalPrice, locale)}</span>
                  </div>
                  <p className="mt-1 text-sm text-[#6b6255]">{formatDate(visit.completedAt, locale)}</p>
                </div>
              );
            })}
          </div>
        </Panel>
      </section>
      <AppointmentEditor
        open={appointmentDialog.open}
        initialClientId={appointmentDialog.open ? appointmentDialog.clientId : undefined}
        title={dictionary.appointments.newAppointment}
        locale={locale}
        dictionary={dictionary}
        onClose={() => setAppointmentDialog({ open: false })}
      />
    </AppShell>
  );
}

export function ServicesScreen({ locale }: ScreenProps) {
  const dictionary = getDictionary(locale);
  const demo = useDemo();
  const [editing, setEditing] = useState<Service | null>(null);
  const [open, setOpen] = useState(false);

  return (
    <AppShell dictionary={dictionary} locale={locale} activePath="/services" title={dictionary.services.title} subtitle={dictionary.services.subtitle}>
      <div className="mb-5 flex justify-end">
        <Button tone="brass" onClick={() => { setEditing(null); setOpen(true); }}>
          {dictionary.services.addService}
        </Button>
      </div>
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {demo.services.map((service) => (
          <article key={service.id} className="rounded-2xl border border-[#e2d7c5] bg-[#fffaf3] p-5 shadow-sm">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-xl font-black">{getServiceName(service, locale)}</h3>
                <p className="mt-1 text-sm font-bold text-[#7a612d]">{getServiceCategory(service, locale)}</p>
              </div>
              <StatusBadge label={service.status === "ACTIVE" ? dictionary.common.active : dictionary.common.inactive} status={service.status} />
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <SoftMetric label={dictionary.common.duration} value={`${service.durationMinutes} ${dictionary.common.minutes}`} />
              <SoftMetric label={dictionary.common.price} value={formatMoney(service.price, locale)} />
            </div>
            <div className="mt-5 flex gap-2">
              <Button className="flex-1" onClick={() => { setEditing(service); setOpen(true); }}>{dictionary.common.edit}</Button>
              <Button className="flex-1" tone={service.status === "ACTIVE" ? "danger" : "primary"} onClick={() => demo.toggleService(service.id)}>
                {service.status === "ACTIVE" ? dictionary.services.deactivate : dictionary.services.activate}
              </Button>
            </div>
          </article>
        ))}
      </section>
      <ServiceEditor open={open} service={editing} dictionary={dictionary} onClose={() => setOpen(false)} />
    </AppShell>
  );
}

export function BarbersScreen({ locale }: ScreenProps) {
  const dictionary = getDictionary(locale);
  const demo = useDemo();
  const [selected, setSelected] = useState<Barber | null>(null);

  return (
    <AppShell dictionary={dictionary} locale={locale} activePath="/barbers" title={dictionary.barbers.title} subtitle={dictionary.barbers.subtitle}>
      <section className="grid gap-4 xl:grid-cols-2">
        {demo.barbers.map((barber) => {
          const todayClients = demo.clients.filter((client) => barber.todayClientIds.includes(client.id));
          return (
            <article key={barber.id} className="rounded-2xl border border-[#e2d7c5] bg-[#fffaf3] p-5 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="grid size-14 place-items-center rounded-2xl bg-[#151412] text-sm font-black text-[#c29a4a]">
                  {barber.avatarInitials}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-2xl font-black">{barber.name}</h3>
                    <StatusBadge label={barber.status === "ACTIVE" ? dictionary.common.active : dictionary.common.inactive} status={barber.status} />
                  </div>
                  <p className="mt-1 text-sm font-bold text-[#6b6255]">{barber.role}</p>
                </div>
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                <SoftMetric label={dictionary.barbers.schedule} value={barber.workHours} />
                <SoftMetric label={dictionary.common.revenue} value={formatMoney(barber.revenueToday, locale)} />
                <SoftMetric label={dictionary.barbers.rating} value={barber.rating.toFixed(1)} />
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {todayClients.map((client) => (
                  <span key={client.id} className="rounded-full bg-[#efe5d2] px-3 py-1 text-xs font-black text-[#5d5548]">
                    {client.fullName}
                  </span>
                ))}
              </div>
              <div className="mt-5 flex gap-2">
                <Button className="flex-1" onClick={() => setSelected(barber)}>{dictionary.barbers.details}</Button>
                <Button className="flex-1" onClick={() => demo.toggleBarber(barber.id)}>{dictionary.barbers.changeStatus}</Button>
              </div>
            </article>
          );
        })}
      </section>
      <Modal open={Boolean(selected)} title={dictionary.barbers.details} closeLabel={dictionary.states.close} onClose={() => setSelected(null)}>
        {selected ? (
          <div className="space-y-3">
            <DarkInfo label={dictionary.common.barber} value={selected.name} />
            <DarkInfo label={dictionary.common.phone} value={selected.phone} />
            <DarkInfo label={dictionary.barbers.schedule} value={selected.workHours} />
            <DarkInfo label={dictionary.barbers.todayClients} value={String(selected.todayClientIds.length)} />
          </div>
        ) : null}
      </Modal>
    </AppShell>
  );
}

export function AnalyticsScreen({ locale }: ScreenProps) {
  const dictionary = getDictionary(locale);
  const demo = useDemo();
  const max = Math.max(...demo.analytics.revenueSeries.map((point) => point.amount), 1);

  return (
    <AppShell dictionary={dictionary} locale={locale} activePath="/analytics" title={dictionary.analytics.title} subtitle={dictionary.analytics.subtitle}>
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <BigMetric label={dictionary.analytics.dailyRevenue} value={formatMoney(demo.analytics.dailyRevenue, locale)} dark />
        <BigMetric label={dictionary.analytics.weeklyRevenue} value={formatMoney(demo.analytics.weeklyRevenue, locale)} />
        <BigMetric label={dictionary.analytics.monthlyRevenue} value={formatMoney(demo.analytics.monthlyRevenue, locale)} />
        <BigMetric label={dictionary.analytics.averageCheck} value={formatMoney(demo.analytics.averageCheck, locale)} brass />
      </section>
      <section className="mt-6 grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <Panel title={dictionary.common.revenue}>
          <div className="flex h-64 items-end gap-3">
            {demo.analytics.revenueSeries.map((point) => (
              <div key={point.label} className="flex flex-1 flex-col items-center gap-2">
                <div className="flex h-48 w-full items-end rounded-xl bg-[#efe5d2]">
                  <div className="w-full rounded-xl bg-[#c29a4a]" style={{ height: `${Math.max((point.amount / max) * 100, 4)}%` }} />
                </div>
                <span className="text-xs font-black">{point.label}</span>
              </div>
            ))}
          </div>
        </Panel>
        <Panel title={dictionary.analytics.barberPerformance}>
          <MetricList items={demo.analytics.barberPerformance} />
        </Panel>
      </section>
      <section className="mt-6 grid gap-4 lg:grid-cols-3">
        <Panel title={dictionary.analytics.topServices}><MetricList items={demo.analytics.topServices} /></Panel>
        <Panel title={dictionary.analytics.topClients}><MetricList items={demo.analytics.topClients} /></Panel>
        <Panel title={dictionary.analytics.completedVisits}><BigMetric label={dictionary.analytics.completedVisits} value={String(demo.analytics.completedVisits)} /></Panel>
      </section>
    </AppShell>
  );
}

export function SettingsScreen({ locale }: ScreenProps) {
  const dictionary = getDictionary(locale);
  const demo = useDemo();
  const [settings, setSettings] = useState<ShopSettingsDemo>(demo.settings);

  return (
    <AppShell dictionary={dictionary} locale={locale} activePath="/settings" title={dictionary.settings.title} subtitle={dictionary.settings.subtitle}>
      <form
        className="grid gap-4 lg:grid-cols-2"
        onSubmit={(event) => {
          event.preventDefault();
          demo.updateSettings(settings);
        }}
      >
        <Panel title={dictionary.settings.shopProfile}>
          <div className="grid gap-4">
            <FormField label={dictionary.app.name} value={settings.shopName} onChange={(event) => setSettings({ ...settings, shopName: event.target.value })} />
            <FormField label={dictionary.common.phone} value={settings.phone} onChange={(event) => setSettings({ ...settings, phone: event.target.value })} />
            <FormField label={dictionary.settings.address} value={settings.address} onChange={(event) => setSettings({ ...settings, address: event.target.value })} />
          </div>
        </Panel>
        <Panel title={dictionary.settings.workingHours}>
          <div className="grid gap-4">
            <FormField label={dictionary.settings.weekdayHours} value={settings.weekdayHours} onChange={(event) => setSettings({ ...settings, weekdayHours: event.target.value })} />
            <FormField label={dictionary.settings.weekendHours} value={settings.weekendHours} onChange={(event) => setSettings({ ...settings, weekendHours: event.target.value })} />
            <FormField label={dictionary.settings.loyaltyThreshold} type="number" value={settings.loyaltyThreshold} onChange={(event) => setSettings({ ...settings, loyaltyThreshold: Number(event.target.value) })} />
          </div>
        </Panel>
        <div className="lg:col-span-2">
          <Button type="submit" tone="brass">{dictionary.settings.saveSettings}</Button>
        </div>
      </form>
    </AppShell>
  );
}

function AppointmentEditor({
  open,
  initialClientId,
  title,
  locale,
  dictionary,
  onClose,
}: {
  open: boolean;
  initialClientId?: string;
  title: string;
  locale: SupportedLocale;
  dictionary: Dictionary;
  onClose(): void;
}) {
  const demo = useDemo();
  const [clientId, setClientId] = useState(initialClientId ?? demo.clients[0]?.id ?? "");
  const [newClientName, setNewClientName] = useState("");
  const [newClientPhone, setNewClientPhone] = useState("");
  const [serviceId, setServiceId] = useState(demo.services[0]?.id ?? "");
  const [barberId, setBarberId] = useState(demo.barbers[0]?.id ?? "");
  const [date, setDate] = useState("2026-07-10");
  const [time, setTime] = useState("16:20");
  const selectedService = demo.services.find((service) => service.id === serviceId);
  const [price, setPrice] = useState(selectedService?.price.amount ?? 70000);
  const [notes, setNotes] = useState("");

  return (
    <Modal open={open} title={title} closeLabel={dictionary.states.close} onClose={onClose}>
      <form
        className="grid gap-4 sm:grid-cols-2"
        onSubmit={(event) => {
          event.preventDefault();
          const result = demo.addAppointment({
            clientId,
            newClientName,
            newClientPhone,
            serviceId,
            barberId,
            date,
            time,
            price,
            notes,
          });
          if (result.ok) {
            onClose();
          } else {
            demo.showToast(result.message, "error");
          }
        }}
      >
        <FormField label={dictionary.appointments.clientSearch} as="select" value={clientId} onChange={(event) => setClientId(event.target.value)}>
          {demo.clients.map((client) => <option key={client.id} value={client.id}>{client.fullName}</option>)}
          <option value="new">{dictionary.appointments.newClientInline}</option>
        </FormField>
        {clientId === "new" ? (
          <>
            <FormField label={dictionary.clients.title} value={newClientName} onChange={(event) => setNewClientName(event.target.value)} required />
            <FormField label={dictionary.common.phone} value={newClientPhone} onChange={(event) => setNewClientPhone(event.target.value)} required />
          </>
        ) : null}
        <FormField
          label={dictionary.appointments.serviceSelection}
          as="select"
          value={serviceId}
          onChange={(event) => {
            setServiceId(event.target.value);
            const service = demo.services.find((item) => item.id === event.target.value);
            if (service) setPrice(service.price.amount);
          }}
        >
          {demo.services.filter((service) => service.status === "ACTIVE").map((service) => (
            <option key={service.id} value={service.id}>{getServiceName(service, locale)}</option>
          ))}
        </FormField>
        <FormField label={dictionary.appointments.barberSelection} as="select" value={barberId} onChange={(event) => setBarberId(event.target.value)}>
          {demo.barbers.filter((barber) => barber.status === "ACTIVE").map((barber) => <option key={barber.id} value={barber.id}>{barber.name}</option>)}
        </FormField>
        <FormField label={dictionary.common.today} type="date" value={date} onChange={(event) => setDate(event.target.value)} />
        <FormField label={dictionary.appointments.selectAvailableTime} as="select" value={time} onChange={(event) => setTime(event.target.value)}>
          {["09:00", "10:30", "12:00", "15:00", "16:20", "18:10", "19:00"].map((slot) => <option key={slot} value={slot}>{slot}</option>)}
        </FormField>
        <FormField label={dictionary.common.price} type="number" value={price} onChange={(event) => setPrice(Number(event.target.value))} />
        <FormField className="sm:col-span-2" label={dictionary.common.notes} as="textarea" rows={3} value={notes} onChange={(event) => setNotes(event.target.value)} />
        <div className="flex justify-end gap-3 sm:col-span-2">
          <Button onClick={onClose}>{dictionary.common.cancel}</Button>
          <Button type="submit" tone="primary">{dictionary.common.save}</Button>
        </div>
      </form>
    </Modal>
  );
}

function RescheduleEditor({ state, dictionary, onClose }: { state: RescheduleState; dictionary: Dictionary; onClose(): void }) {
  const demo = useDemo();
  const [date, setDate] = useState("2026-07-10");
  const [time, setTime] = useState("16:20");
  const [barberId, setBarberId] = useState(demo.barbers[0]?.id ?? "");

  return (
    <Modal open={state.open} title={dictionary.appointments.rescheduleFlow} closeLabel={dictionary.states.close} onClose={onClose}>
      <form
        className="grid gap-4"
        onSubmit={(event) => {
          event.preventDefault();
          if (!state.open) return;
          const result = demo.rescheduleAppointment({ appointmentId: state.appointment.id, barberId, date, time });
          if (result.ok) onClose();
          else demo.showToast(result.message, "error");
        }}
      >
        <FormField label={dictionary.appointments.barberSelection} as="select" value={barberId} onChange={(event) => setBarberId(event.target.value)}>
          {demo.barbers.map((barber) => <option key={barber.id} value={barber.id}>{barber.name}</option>)}
        </FormField>
        <FormField label={dictionary.common.today} type="date" value={date} onChange={(event) => setDate(event.target.value)} />
        <FormField label={dictionary.appointments.selectAvailableTime} as="select" value={time} onChange={(event) => setTime(event.target.value)}>
          {["09:00", "10:30", "12:00", "15:00", "16:20", "18:10", "19:00"].map((slot) => <option key={slot}>{slot}</option>)}
        </FormField>
        <div className="flex justify-end gap-3">
          <Button onClick={onClose}>{dictionary.common.cancel}</Button>
          <Button type="submit" tone="primary">{dictionary.common.save}</Button>
        </div>
      </form>
    </Modal>
  );
}

function ClientEditor({ open, locale, dictionary, onClose }: { open: boolean; locale: SupportedLocale; dictionary: Dictionary; onClose(): void }) {
  const demo = useDemo();
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("+998 ");
  const [barberId, setBarberId] = useState(demo.barbers[0]?.id ?? "");
  const [preferredHaircut, setPreferredHaircut] = useState("");
  const [notes, setNotes] = useState("");

  return (
    <Modal open={open} title={dictionary.clients.addClient} closeLabel={dictionary.states.close} onClose={onClose}>
      <form
        className="grid gap-4 sm:grid-cols-2"
        onSubmit={(event) => {
          event.preventDefault();
          demo.addClient({ fullName, phone, preferredLanguage: locale, preferredBarberId: barberId, preferredHaircut, notes });
          onClose();
        }}
      >
        <FormField label={dictionary.clients.title} value={fullName} onChange={(event) => setFullName(event.target.value)} required />
        <FormField label={dictionary.common.phone} value={phone} onChange={(event) => setPhone(event.target.value)} required />
        <FormField label={dictionary.clients.preferredBarber} as="select" value={barberId} onChange={(event) => setBarberId(event.target.value)}>
          {demo.barbers.map((barber) => <option key={barber.id} value={barber.id}>{barber.name}</option>)}
        </FormField>
        <FormField label={dictionary.clients.preferredHaircut} value={preferredHaircut} onChange={(event) => setPreferredHaircut(event.target.value)} />
        <FormField label={dictionary.common.notes} as="textarea" rows={3} value={notes} onChange={(event) => setNotes(event.target.value)} className="sm:col-span-2" />
        <div className="flex justify-end gap-3 sm:col-span-2">
          <Button onClick={onClose}>{dictionary.common.cancel}</Button>
          <Button type="submit" tone="primary">{dictionary.common.save}</Button>
        </div>
      </form>
    </Modal>
  );
}

function ServiceEditor({ open, service, dictionary, onClose }: { open: boolean; service: Service | null; dictionary: Dictionary; onClose(): void }) {
  const demo = useDemo();
  const [nameUz, setNameUz] = useState(service?.nameUz ?? "");
  const [nameRu, setNameRu] = useState(service?.nameRu ?? "");
  const [categoryUz, setCategoryUz] = useState(service?.categoryUz ?? "");
  const [categoryRu, setCategoryRu] = useState(service?.categoryRu ?? "");
  const [durationMinutes, setDurationMinutes] = useState(service?.durationMinutes ?? 30);
  const [price, setPrice] = useState(service?.price.amount ?? 60000);

  return (
    <Modal open={open} title={service ? dictionary.services.editService : dictionary.services.addService} closeLabel={dictionary.states.close} onClose={onClose}>
      <form
        className="grid gap-4 sm:grid-cols-2"
        onSubmit={(event) => {
          event.preventDefault();
          demo.addOrUpdateService({ id: service?.id, nameUz, nameRu, categoryUz, categoryRu, durationMinutes, price });
          onClose();
        }}
      >
        <FormField label="UZ" value={nameUz} onChange={(event) => setNameUz(event.target.value)} required />
        <FormField label="RU" value={nameRu} onChange={(event) => setNameRu(event.target.value)} required />
        <FormField label={dictionary.common.category} value={categoryUz} onChange={(event) => setCategoryUz(event.target.value)} required />
        <FormField label={dictionary.common.category} value={categoryRu} onChange={(event) => setCategoryRu(event.target.value)} required />
        <FormField label={dictionary.common.duration} type="number" value={durationMinutes} onChange={(event) => setDurationMinutes(Number(event.target.value))} />
        <FormField label={dictionary.common.price} type="number" value={price} onChange={(event) => setPrice(Number(event.target.value))} />
        <div className="flex justify-end gap-3 sm:col-span-2">
          <Button onClick={onClose}>{dictionary.common.cancel}</Button>
          <Button type="submit" tone="primary">{dictionary.common.save}</Button>
        </div>
      </form>
    </Modal>
  );
}

function InteractiveAppointmentCard({
  appointment,
  locale,
  dictionary,
  onReschedule,
  onCancel,
  onRepeat,
}: {
  appointment: Appointment;
  locale: SupportedLocale;
  dictionary: Dictionary;
  onReschedule(): void;
  onCancel(): void;
  onRepeat(): void;
}) {
  const demo = useDemo();
  const client = demo.clients.find((item) => item.id === appointment.clientId);
  const barber = demo.barbers.find((item) => item.id === appointment.barberId);
  const service = demo.services.find((item) => item.id === appointment.serviceId);
  if (!client || !barber || !service) return null;

  return (
    <article className="rounded-2xl border border-[#e2d7c5] bg-[#fffaf3] p-4 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="text-sm font-black text-[#7a612d]">{formatTime(appointment.startAt, locale)} - {formatTime(appointment.endAt, locale)}</div>
          <h3 className="mt-1 text-xl font-black">{client.fullName}</h3>
          <p className="mt-1 text-sm text-[#6b6255]">{getServiceName(service, locale)} · {barber.name}</p>
        </div>
        <StatusBadge label={dictionary.appointmentStatus[appointment.status]} status={appointment.status} />
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#eadfce] pt-4">
        <span className="font-black">{formatMoney(appointment.price, locale)}</span>
        <AppointmentActions appointment={appointment} dictionary={dictionary} onTransition={(status) => demo.updateAppointmentStatus(appointment.id, status)} onReschedule={onReschedule} onCancel={onCancel} onRepeat={onRepeat} />
      </div>
    </article>
  );
}

function AppointmentActions({
  appointment,
  dictionary,
  onTransition,
  onReschedule,
  onCancel,
  onRepeat,
}: {
  appointment: Appointment;
  dictionary: Dictionary;
  onTransition(status: AppointmentLifecycleStatus): void;
  onReschedule(): void;
  onCancel(): void;
  onRepeat(): void;
}) {
  if (appointment.status === "PENDING") {
    return <ActionGroup actions={[<Button key="confirm" tone="primary" onClick={() => onTransition("CONFIRMED")}>{dictionary.actions.confirm}</Button>, <Button key="reschedule" onClick={onReschedule}>{dictionary.actions.reschedule}</Button>, <Button key="cancel" tone="danger" onClick={onCancel}>{dictionary.actions.cancelAppointment}</Button>]} />;
  }
  if (appointment.status === "CONFIRMED") {
    return <ActionGroup actions={[<Button key="arrived" tone="primary" onClick={() => onTransition("ARRIVED")}>{dictionary.actions.markArrival}</Button>, <Button key="reschedule" onClick={onReschedule}>{dictionary.actions.reschedule}</Button>, <Button key="cancel" tone="danger" onClick={onCancel}>{dictionary.actions.cancelAppointment}</Button>, <Button key="no" onClick={() => onTransition("NO_SHOW")}>{dictionary.actions.noShow}</Button>]} />;
  }
  if (appointment.status === "ARRIVED") {
    return <ActionGroup actions={[<Button key="start" tone="primary" onClick={() => onTransition("IN_PROGRESS")}>{dictionary.actions.start}</Button>, <Button key="cancel" tone="danger" onClick={onCancel}>{dictionary.actions.cancelAppointment}</Button>]} />;
  }
  if (appointment.status === "IN_PROGRESS") {
    return <ActionGroup actions={[<Button key="done" tone="brass" onClick={() => onTransition("COMPLETED")}>{dictionary.actions.completeVisit}</Button>]} />;
  }
  if (appointment.status === "COMPLETED") {
    return <ActionGroup actions={[<Button key="receipt" onClick={() => onRepeat()}>{dictionary.appointments.viewReceipt}</Button>, <Button key="repeat" tone="primary" onClick={onRepeat}>{dictionary.appointments.repeatBooking}</Button>]} />;
  }
  return <ActionGroup actions={[<Button key="repeat" tone="primary" onClick={onRepeat}>{dictionary.appointments.repeatBooking}</Button>]} />;
}

function ActionGroup({ actions }: { actions: React.ReactNode[] }) {
  return <div className="flex flex-wrap gap-2">{actions}</div>;
}

function TimelineRow({ appointment, locale, dictionary, highlighted, onPrimary }: { appointment: Appointment; locale: SupportedLocale; dictionary: Dictionary; highlighted: boolean; onPrimary(): void }) {
  return (
    <div className={`rounded-2xl border p-4 ${highlighted ? "border-[#c29a4a] bg-[#151412] text-[#fffaf0]" : "border-[#e2d7c5] bg-[#fffaf3]"}`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <ClientServiceLine appointment={appointment} locale={locale} large={highlighted} />
        <StatusBadge label={dictionary.appointmentStatus[appointment.status]} status={appointment.status} />
      </div>
      {highlighted ? (
        <Button className="mt-4" tone="brass" onClick={onPrimary}>{dictionary.appointments.repeatBooking}</Button>
      ) : null}
    </div>
  );
}

function ClientServiceLine({ appointment, locale, large = false }: { appointment: Appointment; locale: SupportedLocale; large?: boolean }) {
  const demo = useDemo();
  const client = demo.clients.find((item) => item.id === appointment.clientId);
  const service = demo.services.find((item) => item.id === appointment.serviceId);
  const barber = demo.barbers.find((item) => item.id === appointment.barberId);
  return (
    <div>
      <div className="text-sm font-black text-[#c29a4a]">{formatTime(appointment.startAt, locale)} - {formatTime(appointment.endAt, locale)}</div>
      <div className={large ? "mt-1 text-2xl font-black" : "mt-1 text-lg font-black"}>{client?.fullName}</div>
      <div className="mt-1 text-sm opacity-75">{service ? getServiceName(service, locale) : ""} · {barber?.name}</div>
    </div>
  );
}

function MiniAppointment({ appointment, locale, dictionary }: { appointment: Appointment; locale: SupportedLocale; dictionary: Dictionary }) {
  const demo = useDemo();
  const client = demo.clients.find((item) => item.id === appointment.clientId);
  return (
    <div className="flex items-center justify-between gap-3 rounded-xl bg-[#f8f0e2] p-3">
      <div>
        <div className="text-sm font-black">{client?.fullName}</div>
        <div className="text-xs text-[#6b6255]">{formatTime(appointment.startAt, locale)}</div>
      </div>
      <Button tone="primary" onClick={() => demo.updateAppointmentStatus(appointment.id, "CONFIRMED")}>{dictionary.actions.confirm}</Button>
    </div>
  );
}

function ClientTile({ client, locale, dictionary }: { client: Client; locale: SupportedLocale; dictionary: Dictionary }) {
  const average = client.totalVisits ? client.totalSpending.amount / client.totalVisits : 0;
  return (
    <Link href={withLocale(`/clients/${client.id}`, locale)} className="rounded-2xl border border-[#e2d7c5] bg-[#fffaf3] p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c29a4a]">
      <div className="flex items-center gap-3">
        <div className="grid size-12 place-items-center rounded-2xl bg-[#151412] text-sm font-black text-[#c29a4a]">{getInitials(client.fullName)}</div>
        <div className="min-w-0">
          <h3 className="truncate text-lg font-black">{client.fullName}</h3>
          <p className="text-sm text-[#6b6255]">{client.phone}</p>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2">
        <SoftMetric label={dictionary.clients.totalVisits} value={String(client.totalVisits)} />
        <SoftMetric label={dictionary.clients.averageCheck} value={formatMoney({ amount: average, currency: "UZS" }, locale)} />
        <SoftMetric label={dictionary.common.points} value={String(client.loyaltyPoints)} />
      </div>
    </Link>
  );
}

function MobileAgenda({ appointments, locale, dictionary }: { appointments: Appointment[]; locale: SupportedLocale; dictionary: Dictionary }) {
  return (
    <div className="grid gap-3">
      {appointments.slice(0, 7).map((appointment) => (
        <div key={appointment.id} className="rounded-xl bg-[#f8f0e2] p-3">
          <div className="flex items-center justify-between gap-2">
            <ClientServiceLine appointment={appointment} locale={locale} />
            <StatusBadge label={dictionary.appointmentStatus[appointment.status]} status={appointment.status} />
          </div>
        </div>
      ))}
    </div>
  );
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-[#e2d7c5] bg-[#fffaf3] p-5 shadow-sm">
      <h2 className="text-xl font-black text-[#171513]">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function BigMetric({ label, value, detail, dark, brass }: { label: string; value: string; detail?: string; dark?: boolean; brass?: boolean }) {
  return (
    <article className={`min-h-32 rounded-2xl border p-5 shadow-sm ${dark ? "border-[#151412] bg-[#151412] text-[#fffaf0]" : brass ? "border-[#c29a4a] bg-[#c29a4a] text-[#151412]" : "border-[#e2d7c5] bg-[#fffaf3] text-[#171513]"}`}>
      <p className="text-sm font-black opacity-75">{label}</p>
      <div className="mt-3 text-4xl font-black">{value}</div>
      {detail ? <p className="mt-3 text-sm font-bold opacity-75">{detail}</p> : null}
    </article>
  );
}

function SoftMetric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-[#f8f0e2] p-3">
      <div className="text-xs font-black text-[#6b6255]">{label}</div>
      <div className="mt-1 text-sm font-black text-[#171513]">{value}</div>
    </div>
  );
}

function DarkMetric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-[#3c3529] bg-[#211f1b] p-4">
      <div className="text-xs font-black text-[#9f9789]">{label}</div>
      <div className="mt-2 text-lg font-black">{value}</div>
    </div>
  );
}

function DarkInfo({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-[#151412] p-4 text-[#fffaf0]">
      <div className="text-xs font-black text-[#c29a4a]">{label}</div>
      <div className="mt-1 font-black">{value}</div>
    </div>
  );
}

function ClientListRow({ client, locale }: { client: Client; locale: SupportedLocale }) {
  return (
    <Link href={withLocale(`/clients/${client.id}`, locale)} className="flex min-h-12 items-center gap-3 rounded-xl bg-[#f8f0e2] px-3">
      <span className="grid size-8 place-items-center rounded-lg bg-[#151412] text-xs font-black text-[#c29a4a]">{getInitials(client.fullName)}</span>
      <span className="font-black">{client.fullName}</span>
    </Link>
  );
}

function ProgressRow({ label, value, max }: { label: string; value: number; max: number }) {
  return (
    <div>
      <div className="flex justify-between text-sm font-black">
        <span>{label}</span>
        <span>{value}</span>
      </div>
      <div className="mt-2 h-3 rounded-full bg-[#efe5d2]">
        <div className="h-3 rounded-full bg-[#c29a4a]" style={{ width: `${Math.min(100, (value / max) * 100)}%` }} />
      </div>
    </div>
  );
}

function MetricList({ items }: { items: { id: string; label: string; value: number }[] }) {
  return (
    <div className="space-y-3">
      {items.map((item, index) => (
        <div key={item.id} className="flex items-center justify-between gap-3 rounded-xl bg-[#f8f0e2] p-3">
          <div className="flex items-center gap-3">
            <span className="grid size-8 place-items-center rounded-lg bg-[#151412] text-xs font-black text-[#c29a4a]">{index + 1}</span>
            <span className="text-sm font-black">{item.label}</span>
          </div>
          <span className="text-sm font-black text-[#7a612d]">{formatNumber(item.value)}</span>
        </div>
      ))}
    </div>
  );
}

function todaySortedAppointments(appointments: Appointment[]) {
  return appointments
    .filter((appointment) => appointment.startAt.startsWith("2026-07-10"))
    .sort((left, right) => new Date(left.startAt).getTime() - new Date(right.startAt).getTime());
}
