import { AnalyticsScreen } from "@/components/screens/DemoScreens";
import { resolveLocale } from "@/lib/i18n/dictionaries";

type AnalyticsPageProps = {
  searchParams: Promise<{ lang?: string | string[] }>;
};

export default async function AnalyticsPage({ searchParams }: AnalyticsPageProps) {
  const locale = resolveLocale((await searchParams).lang);

  return <AnalyticsScreen locale={locale} />;
}
