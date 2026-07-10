import { SettingsScreen } from "@/components/screens/DemoScreens";
import { resolveLocale } from "@/lib/i18n/dictionaries";

type SettingsPageProps = {
  searchParams: Promise<{ lang?: string | string[] }>;
};

export default async function SettingsPage({ searchParams }: SettingsPageProps) {
  const locale = resolveLocale((await searchParams).lang);

  return <SettingsScreen locale={locale} />;
}
