import { ClientProfileScreen } from "@/components/screens/DemoScreens";
import { resolveLocale } from "@/lib/i18n/dictionaries";

type ClientProfilePageProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ lang?: string | string[] }>;
};

export default async function ClientProfilePage({ params, searchParams }: ClientProfilePageProps) {
  const [{ id }, resolvedSearchParams] = await Promise.all([params, searchParams]);
  const locale = resolveLocale(resolvedSearchParams.lang);

  return <ClientProfileScreen clientId={id} locale={locale} />;
}
