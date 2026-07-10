type ErrorStateProps = {
  title: string;
  body: string;
};

export function ErrorState({ title, body }: ErrorStateProps) {
  return (
    <div className="rounded-md border border-[#e5b6aa] bg-[#fff7f5] p-6">
      <h3 className="text-lg font-bold text-[#8b3228]">{title}</h3>
      <p className="mt-2 text-sm text-[#6e665a]">{body}</p>
    </div>
  );
}
