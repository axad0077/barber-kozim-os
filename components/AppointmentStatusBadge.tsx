import type { AppointmentLifecycleStatus } from "@/types/domain";

type AppointmentStatusBadgeProps = {
  status: AppointmentLifecycleStatus;
  label: string;
};

export function AppointmentStatusBadge({ status, label }: AppointmentStatusBadgeProps) {
  const className: Record<AppointmentLifecycleStatus, string> = {
    PENDING: "bg-[#fff2cc] text-[#755512]",
    CONFIRMED: "bg-[#dff3e8] text-[#1f6b49]",
    ARRIVED: "bg-[#e8eefc] text-[#244983]",
    IN_PROGRESS: "bg-[#171513] text-[#f7f4ed]",
    COMPLETED: "bg-[#e4f4dd] text-[#2f6f22]",
    CANCELLED: "bg-[#f5ded8] text-[#8b3228]",
    NO_SHOW: "bg-[#eee8df] text-[#63594a]",
  };

  return (
    <span className={`inline-flex items-center rounded-sm px-2.5 py-1 text-xs font-bold ${className[status]}`}>
      {label}
    </span>
  );
}
