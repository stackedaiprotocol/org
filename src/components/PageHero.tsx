import type { ReactNode } from "react";

export function PageHero({ headline, subhead, cta }: { headline: string; subhead: string; cta?: ReactNode }) {
  return (
    <section className="grid-texture border-b border-white/10">
      <div className="section-shell">
        <h1 className="max-w-4xl text-4xl font-semibold leading-tight md:text-5xl">{headline}</h1>
        <p className="mt-6 max-w-3xl text-lg text-white/80">{subhead}</p>
        {cta ? <div className="mt-8">{cta}</div> : null}
      </div>
    </section>
  );
}
