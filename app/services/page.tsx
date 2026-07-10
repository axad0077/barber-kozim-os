import { AppShell } from "@/components/AppShell";
import { ServiceCard } from "@/components/ServiceCard";
import { getDictionary, resolveLocale } from "@/lib/i18n/dictionaries";
import { mockRepository } from "@/lib/repositories/mock";

type ServicesPageProps = {
  searchParams: Promise<{ lang?: string | string[] }>;
};

export default async function ServicesPage({ searchParams }: ServicesPageProps) {
  const locale = resolveLocale((await searchParams).lang);
  const dictionary = getDictionary(locale);
  const services = mockRepository.listServices();

  return (
    <AppShell
      dictionary={dictionary}
      locale={locale}
      activePath="/services"
      title={dictionary.services.title}
      subtitle={dictionary.services.subtitle}
    >
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {services.map((service) => (
          <ServiceCard key={service.id} service={service} dictionary={dictionary} locale={locale} />
        ))}
      </section>
    </AppShell>
  );
}
