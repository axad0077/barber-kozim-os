import { DashboardScreen } from "@/components/screens/DemoScreens";
import { resolveLocale } from "@/lib/i18n/dictionaries";

type DashboardPageProps = {
  searchParams: Promise<{ lang?: string | string[] }>;
};

export default async function DashboardPage({ searchParams }: DashboardPageProps) {
  const locale = resolveLocale((await searchParams).lang);

  return <DashboardScreen locale={locale} />;
}
