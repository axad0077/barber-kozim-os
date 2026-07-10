import { AppShell } from "@/components/AppShell";
import { getDictionary, resolveLocale } from "@/lib/i18n/dictionaries";

type SettingsPageProps = {
  searchParams: Promise<{ lang?: string | string[] }>;
};

export default async function SettingsPage({ searchParams }: SettingsPageProps) {
  const locale = resolveLocale((await searchParams).lang);
  const dictionary = getDictionary(locale);

  return (
    <AppShell
      dictionary={dictionary}
      locale={locale}
      activePath="/settings"
      title={dictionary.settings.title}
      subtitle={dictionary.settings.subtitle}
    >
      <section className="grid gap-4 lg:grid-cols-2">
        <SettingsPanel title={dictionary.settings.shopProfile}>
          <Field label={dictionary.app.name} value="BARBER KOZIM" />
          <Field label={dictionary.common.phone} value="+998 90 777 12 12" />
          <Field label={dictionary.common.language} value={dictionary.app.localeName} />
        </SettingsPanel>
        <SettingsPanel title={dictionary.settings.workingHours}>
          <Field label={dictionary.common.week} value="Dushanba - Shanba" />
          <Field label={dictionary.common.today} value="09:00 - 20:00" />
          <Field label={dictionary.dashboard.freeSlots} value="4" />
        </SettingsPanel>
        <SettingsPanel title={dictionary.settings.notifications}>
          <Field label="Telegram" value={dictionary.common.inactive} />
          <Field label={dictionary.settings.databaseNotice} value={dictionary.common.inactive} />
        </SettingsPanel>
        <SettingsPanel title={dictionary.settings.security}>
          <Field label={dictionary.nav.login} value={dictionary.settings.databaseNotice} />
          <Field label={dictionary.common.status} value={dictionary.common.active} />
        </SettingsPanel>
      </section>
    </AppShell>
  );
}

function SettingsPanel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-md border border-[#e3dbce] bg-[#fffdf8] p-5 shadow-sm">
      <h2 className="text-xl font-bold text-[#1d1c19]">{title}</h2>
      <div className="mt-5 space-y-3">{children}</div>
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex min-h-12 items-center justify-between gap-4 rounded-md bg-[#f7f4ed] px-4">
      <span className="text-sm font-semibold text-[#6e665a]">{label}</span>
      <span className="text-right text-sm font-bold text-[#1d1c19]">{value}</span>
    </div>
  );
}
