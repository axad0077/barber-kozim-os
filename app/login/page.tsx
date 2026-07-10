import { getDictionary, resolveLocale } from "@/lib/i18n/dictionaries";

type LoginPageProps = {
  searchParams: Promise<{ lang?: string | string[] }>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const locale = resolveLocale((await searchParams).lang);
  const dictionary = getDictionary(locale);

  return (
    <main className="grid min-h-screen bg-[#171513] p-4 text-[#f7f4ed] sm:p-8">
      <section className="mx-auto grid w-full max-w-5xl overflow-hidden rounded-md border border-[#3b352c] bg-[#211f1b] shadow-2xl lg:grid-cols-[1fr_420px]">
        <div className="flex min-h-[420px] flex-col justify-between p-6 sm:p-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#c49a45]">
              {dictionary.app.name}
            </p>
            <h1 className="mt-5 max-w-xl text-4xl font-bold leading-tight sm:text-5xl">
              {dictionary.login.subtitle}
            </h1>
          </div>
          <div className="mt-10 grid gap-3 sm:grid-cols-3">
            <div className="rounded-md border border-[#3b352c] p-4">
              <div className="text-2xl font-bold">18</div>
              <div className="mt-1 text-sm text-[#bdb4a6]">{dictionary.dashboard.appointmentCount}</div>
            </div>
            <div className="rounded-md border border-[#3b352c] p-4">
              <div className="text-2xl font-bold">520K</div>
              <div className="mt-1 text-sm text-[#bdb4a6]">{dictionary.dashboard.expectedRevenue}</div>
            </div>
            <div className="rounded-md border border-[#3b352c] p-4">
              <div className="text-2xl font-bold">4</div>
              <div className="mt-1 text-sm text-[#bdb4a6]">{dictionary.dashboard.freeSlots}</div>
            </div>
          </div>
        </div>
        <form className="bg-[#fffdf8] p-6 text-[#1d1c19] sm:p-8">
          <h2 className="text-2xl font-bold">{dictionary.login.title}</h2>
          <p className="mt-2 text-sm leading-6 text-[#6e665a]">{dictionary.login.hint}</p>
          <div className="mt-8 grid gap-5">
            <label className="grid gap-2 text-sm font-bold text-[#5d5548]">
              {dictionary.login.phone}
              <input
                type="tel"
                className="min-h-12 rounded-md border-[#d8cfbf] bg-white text-[#1d1c19]"
                placeholder="+998"
              />
            </label>
            <label className="grid gap-2 text-sm font-bold text-[#5d5548]">
              {dictionary.login.password}
              <input
                type="password"
                className="min-h-12 rounded-md border-[#d8cfbf] bg-white text-[#1d1c19]"
              />
            </label>
            <label className="flex min-h-12 items-center gap-3 text-sm font-semibold text-[#5d5548]">
              <input type="checkbox" className="size-5 rounded border-[#d8cfbf] text-[#171513]" />
              {dictionary.login.remember}
            </label>
            <button
              type="button"
              className="min-h-12 rounded-md bg-[#171513] px-5 text-sm font-bold text-[#f7f4ed]"
            >
              {dictionary.login.submit}
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}
