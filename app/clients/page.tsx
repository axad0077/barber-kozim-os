import { ClientsScreen } from "@/components/screens/DemoScreens";
import { resolveLocale } from "@/lib/i18n/dictionaries";

type ClientsPageProps = {
  searchParams: Promise<{ lang?: string | string[] }>;
};

export default async function ClientsPage({ searchParams }: ClientsPageProps) {
  const locale = resolveLocale((await searchParams).lang);

  return <ClientsScreen locale={locale} />;
}
