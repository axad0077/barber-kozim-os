type StatCardProps = {
  label: string;
  value: string;
  detail?: string;
  tone?: "light" | "dark" | "gold";
};

export function StatCard({ label, value, detail, tone = "light" }: StatCardProps) {
  const toneClass = {
    light: "border-[#e3dbce] bg-[#fffdf8] text-[#1d1c19]",
    dark: "border-[#171513] bg-[#171513] text-[#f7f4ed]",
    gold: "border-[#c49a45] bg-[#c49a45] text-[#171513]",
  }[tone];

  return (
    <article className={`min-h-32 rounded-md border p-5 shadow-sm ${toneClass}`}>
      <p className="text-sm font-medium opacity-75">{label}</p>
      <div className="mt-3 text-3xl font-bold">{value}</div>
      {detail ? <p className="mt-3 text-sm leading-5 opacity-75">{detail}</p> : null}
    </article>
  );
}
