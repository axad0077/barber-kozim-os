import { LoginScreen } from "@/components/screens/DemoScreens";
import { resolveLocale } from "@/lib/i18n/dictionaries";

type LoginPageProps = {
  searchParams: Promise<{ lang?: string | string[] }>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const locale = resolveLocale((await searchParams).lang);

  return <LoginScreen locale={locale} />;
}
