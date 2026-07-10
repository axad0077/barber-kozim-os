const foundationItems = [
  "Next.js App Router",
  "TypeScript",
  "Tailwind CSS",
  "PostgreSQL + Prisma",
  "Role-based access foundation",
  "Russian and Uzbek interface readiness",
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-brand-mist px-5 py-8 text-brand-ink sm:px-8">
      <section className="mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-5xl flex-col justify-center">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-leaf">
          Foundation scaffold
        </p>
        <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight sm:text-6xl">
          BARBER KOZIM OS
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-700">
          Production foundation for a bilingual salon-management system in Kokand,
          Uzbekistan. The business workflows are intentionally not implemented yet.
        </p>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {foundationItems.map((item) => (
            <div
              key={item}
              className="border border-slate-200 bg-white px-4 py-3 text-sm font-medium shadow-sm"
            >
              {item}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
