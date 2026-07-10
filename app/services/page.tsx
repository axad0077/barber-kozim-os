import { ServicesScreen } from "@/components/screens/DemoScreens";
import { resolveLocale } from "@/lib/i18n/dictionaries";

type ServicesPageProps = {
  searchParams: Promise<{ lang?: string | string[] }>;
};

export default async function ServicesPage({ searchParams }: ServicesPageProps) {
  const locale = resolveLocale((await searchParams).lang);

  return <ServicesScreen locale={locale} />;
}
