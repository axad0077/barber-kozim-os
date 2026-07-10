import { AppShell } from "@/components/AppShell";
import { RevenueChart } from "@/components/RevenueChart";
import { StatCard } from "@/components/StatCard";
import { formatMoney } from "@/lib/format";
import { getDictionary, resolveLocale } from "@/lib/i18n/dictionaries";
import { mockRepository } from "@/lib/repositories/mock";

type AnalyticsPageProps = {
  searchParams: Promise<{ lang?: string | string[] }>;
};

export default async function AnalyticsPage({ searchParams }: AnalyticsPageProps) {
  const locale = resolveLocale((await searchParams).lang);
  const dictionary = getDictionary(locale);
  const analytics = mockRepository.getAnalytics();

  return (
    <AppShell
      dictionary={dictionary}
      locale={locale}
      activePath="/analytics"
      title={dictionary.analytics.title}
      subtitle={dictionary.analytics.subtitle}
    >
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label={dictionary.analytics.dailyRevenue} value={formatMoney(analytics.dailyRevenue, locale)} tone="dark" />
        <StatCard label={dictionary.analytics.weeklyRevenue} value={formatMoney(analytics.weeklyRevenue, locale)} />
        <StatCard label={dictionary.analytics.monthlyRevenue} value={formatMoney(analytics.monthlyRevenue, locale)} />
        <StatCard label={dictionary.analytics.averageCheck} value={formatMoney(analytics.averageCheck, locale)} tone="gold" />
      </section>
      <section className="mt-6 grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <RevenueChart data={analytics.revenueSeries} locale={locale} />
        <div className="grid gap-4">
          <StatCard label={dictionary.analytics.appointmentCount} value={String(analytics.appointmentCount)} />
          <StatCard label={dictionary.analytics.completedVisits} value={String(analytics.completedVisits)} />
          <StatCard label={dictionary.analytics.cancellations} value={String(analytics.cancellations)} />
          <StatCard label={dictionary.analytics.noShows} value={String(analytics.noShows)} />
        </div>
      </section>
      <section className="mt-6 grid gap-4 lg:grid-cols-3">
        <MetricList title={dictionary.analytics.topServices} items={analytics.topServices} />
        <MetricList title={dictionary.analytics.topClients} items={analytics.topClients} />
        <MetricList title={dictionary.analytics.barberPerformance} items={analytics.barberPerformance} />
      </section>
    </AppShell>
  );
}

function MetricList({ title, items }: { title: string; items: { id: string; label: string; value: number }[] }) {
  return (
    <div className="rounded-md border border-[#e3dbce] bg-[#fffdf8] p-5 shadow-sm">
      <h2 className="text-xl font-bold text-[#1d1c19]">{title}</h2>
      <div className="mt-4 space-y-3">
        {items.map((item, index) => (
          <div key={item.id} className="flex items-center justify-between gap-3 rounded-md bg-[#f7f4ed] p-3">
            <div className="flex items-center gap-3">
              <span className="grid size-8 place-items-center rounded-sm bg-[#171513] text-xs font-bold text-[#c49a45]">
                {index + 1}
              </span>
              <span className="text-sm font-bold text-[#1d1c19]">{item.label}</span>
            </div>
            <span className="text-sm font-bold text-[#9c7b35]">{item.value.toLocaleString("uz-Latn-UZ")}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
