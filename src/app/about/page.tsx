import { PageHero } from "@/components/PageHero";
import { SectionBlock } from "@/components/SectionBlock";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about StackedAI's mission to bring trustworthy, human-centered AI into real-world operations.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        headline="About StackedAI"
        subhead="A trust-first AI initiative focused on bringing accountable, human-centered intelligence into practical workflows."
      />

      <SectionBlock heading="Overview">
        <p>
          StackedAI is a trust-first AI initiative focused on bringing
          accountable, human-centered intelligence into practical workflows. Our
          work begins in construction and the built environment, where reporting,
          documentation, coordination, and traceability are essential to
          real-world execution.
        </p>
      </SectionBlock>

      <SectionBlock heading="The Problem">
        <p>
          Many AI tools are fast, impressive, and flexible — but they often lack
          the operational discipline required for serious professional use.
          Organizations still struggle with fragmented records, inconsistent
          reporting, weak process continuity, and systems that do not clearly
          show how outputs were produced or reviewed.
        </p>
        <p className="mt-4">
          In industries such as construction, facilities, property operations,
          and project-based work, those gaps matter. Trust is not optional.
          Documentation is not secondary. Human oversight remains essential.
        </p>
      </SectionBlock>

      <SectionBlock heading="Our Approach">
        <p className="mb-4">
          StackedAI is being designed to support organizations with:
        </p>
        <ul className="space-y-2 text-white/70">
          <li className="pl-4 border-l-2 border-white/20">
            Structured reporting and documentation
          </li>
          <li className="pl-4 border-l-2 border-white/20">
            Organized operational memory
          </li>
          <li className="pl-4 border-l-2 border-white/20">
            Governed workflows and review layers
          </li>
          <li className="pl-4 border-l-2 border-white/20">
            Traceable outputs and audit-friendly records
          </li>
          <li className="pl-4 border-l-2 border-white/20">
            Branded, professional deliverables
          </li>
          <li className="pl-4 border-l-2 border-white/20">
            Human-in-the-loop AI support for real teams
          </li>
        </ul>
        <p className="mt-4">
          We are not approaching AI as a novelty. We are approaching it as
          infrastructure for responsible work.
        </p>
      </SectionBlock>

      <SectionBlock heading="Why This Matters">
        <p>
          The future of AI will not be defined only by what machines can
          generate. It will be defined by whether people can trust the systems
          around them.
        </p>
        <p className="mt-4">StackedAI is being built around the belief that AI should be:</p>
        <ul className="mt-4 space-y-2 text-white/70">
          <li className="pl-4 border-l-2 border-accent">
            Useful in real operations
          </li>
          <li className="pl-4 border-l-2 border-accent">
            Understandable to the people who rely on it
          </li>
          <li className="pl-4 border-l-2 border-accent">
            Governed by clear standards and oversight
          </li>
          <li className="pl-4 border-l-2 border-accent">
            Aligned with human dignity and responsibility
          </li>
        </ul>
      </SectionBlock>

      <SectionBlock heading="Founder">
        <p>
          Jeff Persson is a construction management professional, operations
          leader, and founder of StackedAI. Over a 25-year career spanning
          general contracting, real estate development, and facility management,
          he has worked across the day-to-day realities of projects, teams,
          schedules, reporting, and execution in the built environment.
        </p>
        <p className="mt-4">
          Drawing on that field-tested background, he is now building StackedAI
          as a platform for trustworthy, traceable, and ethically governed AI
          systems that support real-world work. His focus is on operational
          memory, accountable workflows, human-in-the-loop oversight, and
          practical adoption of AI in industries where trust and coordination
          matter.
        </p>
      </SectionBlock>
    </>
  );
}
