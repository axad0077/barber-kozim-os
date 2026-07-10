type LoadingStateProps = {
  title: string;
  body: string;
};

export function LoadingState({ title, body }: LoadingStateProps) {
  return (
    <div className="rounded-md border border-[#e3dbce] bg-[#fffdf8] p-6">
      <div className="h-2 w-24 animate-pulse rounded bg-[#c49a45]" />
      <h3 className="mt-4 text-lg font-bold text-[#1d1c19]">{title}</h3>
      <p className="mt-2 text-sm text-[#6e665a]">{body}</p>
    </div>
  );
}
