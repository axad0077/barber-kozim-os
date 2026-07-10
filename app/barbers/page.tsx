import { BarbersScreen } from "@/components/screens/DemoScreens";
import { resolveLocale } from "@/lib/i18n/dictionaries";

type BarbersPageProps = {
  searchParams: Promise<{ lang?: string | string[] }>;
};

export default async function BarbersPage({ searchParams }: BarbersPageProps) {
  const locale = resolveLocale((await searchParams).lang);

  return <BarbersScreen locale={locale} />;
}
