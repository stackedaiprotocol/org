import type { ReactNode } from "react";

export function SectionBlock({
  heading,
  children,
  id,
}: {
  heading: string;
  children: ReactNode;
  id?: string;
}) {
  return (
    <section id={id} className="border-b border-white/10 py-16">
      <div className="section-shell">
        <h2 className="text-2xl font-semibold md:text-3xl">{heading}</h2>
        <div className="mt-6 text-white/80">{children}</div>
      </div>
    </section>
  );
}
