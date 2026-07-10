import { AppointmentsScreen } from "@/components/screens/DemoScreens";
import { resolveLocale } from "@/lib/i18n/dictionaries";

type AppointmentsPageProps = {
  searchParams: Promise<{ lang?: string | string[] }>;
};

export default async function AppointmentsPage({ searchParams }: AppointmentsPageProps) {
  const locale = resolveLocale((await searchParams).lang);

  return <AppointmentsScreen locale={locale} />;
}
