import type { Service } from "@/types/domain";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { formatMoney } from "@/lib/format";

type ServiceCardProps = {
  service: Service;
  dictionary: Dictionary;
  locale: "uz" | "ru";
};

export function ServiceCard({ service, dictionary, locale }: ServiceCardProps) {
  const active = service.status === "ACTIVE";

  return (
    <article className="rounded-md border border-[#e3dbce] bg-[#fffdf8] p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-[#1d1c19]">
            {locale === "uz" ? service.nameUz : service.nameRu}
          </h3>
          <p className="mt-1 text-sm text-[#6e665a]">
            {locale === "uz" ? service.categoryUz : service.categoryRu}
          </p>
        </div>
        <span
          className={`rounded-sm px-2.5 py-1 text-xs font-bold ${
            active ? "bg-[#dff3e8] text-[#1f6b49]" : "bg-[#eee8df] text-[#63594a]"
          }`}
        >
          {active ? dictionary.common.active : dictionary.common.inactive}
        </span>
      </div>
      <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
        <div>
          <div className="font-bold text-[#1d1c19]">{service.durationMinutes}</div>
          <div className="text-[#6e665a]">{dictionary.common.minutes}</div>
        </div>
        <div>
          <div className="font-bold text-[#1d1c19]">{formatMoney(service.price, locale)}</div>
          <div className="text-[#6e665a]">{dictionary.common.price}</div>
        </div>
      </div>
      <button className="mt-5 min-h-11 w-full rounded-md border border-[#ded6c8] text-sm font-bold text-[#5d5548]">
        {dictionary.common.edit}
      </button>
    </article>
  );
}
