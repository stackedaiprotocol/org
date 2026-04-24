import { PageHero } from "@/components/PageHero";
import { SectionBlock } from "@/components/SectionBlock";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Axis",
  description:
    "Axis by StackedAI — design and estimating suite for construction professionals.",
};

export default function AxisPage() {
  return (
    <>
      <PageHero
        headline="Axis"
        subhead="A design and estimating suite built for construction professionals. Precision tools for the teams who plan, price, and build."
        cta={
          <a
            href="mailto:admin@stackedai.io"
            className="inline-block rounded bg-accent px-6 py-3 text-sm font-semibold text-white"
          >
            Request a Demo
          </a>
        }
      />

      <SectionBlock heading="Design & Estimating for the Field">
        <p>
          Axis is the design and estimating suite within the StackedAI
          ecosystem. It brings structured tools for takeoffs, cost modeling, and
          project scoping into the same governed environment that powers LogBoss
          — with full traceability and audit-friendly outputs.
        </p>
        <p className="mt-4">
          Whether you are a general contractor preparing a bid or an owner
          evaluating project feasibility, Axis provides the clarity and
          consistency your team needs.
        </p>
      </SectionBlock>

      <SectionBlock heading="Capabilities">
        <ul className="space-y-3 text-white/70">
          <li className="pl-4 border-l-2 border-accent">
            Structured estimating workflows
          </li>
          <li className="pl-4 border-l-2 border-accent">
            Design-phase documentation and output management
          </li>
          <li className="pl-4 border-l-2 border-accent">
            Integration with LogBoss operational data
          </li>
          <li className="pl-4 border-l-2 border-accent">
            Traceable, version-controlled deliverables
          </li>
          <li className="pl-4 border-l-2 border-accent">
            Branded PDF and document exports
          </li>
        </ul>
      </SectionBlock>

      <section className="border-b border-white/10 py-16">
        <div className="section-shell">
          <h2 className="text-2xl font-semibold md:text-3xl">Pricing</h2>
          <p className="mt-4 text-white/80">
            Axis is available as an add-on to any LogBoss plan.
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-2 max-w-2xl">
            <div className="rounded-lg border border-white/10 p-6">
              <h3 className="font-semibold text-white">Per Seat</h3>
              <p className="mt-2 text-2xl font-bold">TBD</p>
            </div>
            <div className="rounded-lg border border-white/10 p-6">
              <h3 className="font-semibold text-white">Per Project</h3>
              <p className="mt-2 text-2xl font-bold">TBD</p>
            </div>
          </div>
          <div className="mt-8">
            <a
              href="mailto:admin@stackedai.io"
              className="inline-block rounded bg-accent px-6 py-3 text-sm font-semibold text-white"
            >
              Get Started
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
