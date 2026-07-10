import type { AppointmentLifecycleStatus } from "@/types/domain";

type StatusBadgeProps = {
  label: string;
  status?: AppointmentLifecycleStatus | "ACTIVE" | "INACTIVE";
};

export function StatusBadge({ label, status }: StatusBadgeProps) {
  const tone =
    status === "PENDING"
      ? "bg-[#fff2cc] text-[#755512]"
      : status === "CONFIRMED" || status === "ACTIVE"
        ? "bg-[#dff3e8] text-[#1f6b49]"
        : status === "ARRIVED"
          ? "bg-[#e8eefc] text-[#244983]"
          : status === "IN_PROGRESS"
            ? "bg-[#171513] text-[#fffaf0]"
            : status === "COMPLETED"
              ? "bg-[#e4f4dd] text-[#2f6f22]"
              : status === "CANCELLED" || status === "INACTIVE"
                ? "bg-[#f5ded8] text-[#8b3228]"
                : "bg-[#eee8df] text-[#63594a]";

  return <span className={`inline-flex rounded-full px-3 py-1 text-xs font-black ${tone}`}>{label}</span>;
}
