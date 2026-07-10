import type { RevenuePoint, SupportedLocale } from "@/types/domain";
import { formatMoney } from "@/lib/format";

type RevenueChartProps = {
  data: RevenuePoint[];
  locale: SupportedLocale;
};

export function RevenueChart({ data, locale }: RevenueChartProps) {
  const max = Math.max(...data.map((point) => point.amount), 1);

  return (
    <div className="rounded-md border border-[#e3dbce] bg-[#fffdf8] p-5 shadow-sm">
      <div className="flex h-64 items-end gap-3">
        {data.map((point) => {
          const height = Math.max((point.amount / max) * 100, 4);
          return (
            <div key={point.label} className="flex flex-1 flex-col items-center gap-2">
              <div className="flex h-48 w-full items-end rounded-sm bg-[#f1eadc]">
                <div
                  className="w-full rounded-sm bg-[#c49a45]"
                  style={{ height: `${height}%` }}
                  title={formatMoney({ amount: point.amount, currency: "UZS" }, locale)}
                />
              </div>
              <span className="text-xs font-bold text-[#5d5548]">{point.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
