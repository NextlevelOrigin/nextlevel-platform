import type { Metadata } from "next";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Carregando..." };

export default async function Loading() {
  return (
    <div className="mx-auto max-w-[1240px] space-y-5 sm:space-y-6">
      <section className="animate-pulse rounded-xl bg-surface-muted px-5 py-5 sm:px-8 sm:py-6">
        <div className="h-3 w-32 rounded bg-accent-soft" />
        <div className="mt-3 h-8 w-64 rounded bg-accent-soft" />
        <div className="mt-2 h-4 w-48 rounded bg-accent-soft" />
        <div className="mt-4 flex gap-2">
          <div className="h-9 w-28 rounded-md bg-accent-soft" />
          <div className="h-9 w-28 rounded-md bg-accent-soft" />
        </div>
      </section>

      <section>
        <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="animate-pulse rounded-xl bg-surface-muted p-4">
              <div className="h-3 w-20 rounded bg-accent-soft" />
              <div className="mt-3 h-7 w-24 rounded bg-accent-soft" />
              <div className="mt-2 h-3 w-32 rounded bg-accent-soft" />
            </div>
          ))}
        </div>
      </section>

      <section>
        <div className="animate-pulse rounded-xl bg-surface-muted p-5 sm:p-6">
          <div className="h-4 w-40 rounded bg-accent-soft" />
          <div className="mt-2 h-3 w-56 rounded bg-accent-soft" />
          <div className="mt-5 h-52 w-full rounded bg-accent-soft" />
        </div>
      </section>

      <section>
        <div className="animate-pulse rounded-xl bg-surface-muted p-5 sm:p-6">
          <div className="h-4 w-32 rounded bg-accent-soft" />
          <div className="mt-4 space-y-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="size-10 shrink-0 rounded-xl bg-accent-soft" />
                <div className="flex-1 space-y-1.5">
                  <div className="h-3.5 w-48 rounded bg-accent-soft" />
                  <div className="h-3 w-72 rounded bg-accent-soft" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}