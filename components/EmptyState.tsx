type EmptyStateProps = {
  title: string;
  body: string;
};

export function EmptyState({ title, body }: EmptyStateProps) {
  return (
    <div className="rounded-md border border-dashed border-[#d8cfbf] bg-[#fffdf8] p-8 text-center">
      <h3 className="text-lg font-bold text-[#1d1c19]">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#6e665a]">{body}</p>
    </div>
  );
}
