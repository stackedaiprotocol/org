import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { SectionBlock } from "@/components/SectionBlock";

export default function HomePage() {
  return (
    <>
      <PageHero
        headline="Trustworthy AI for Real-World Operations"
        subhead="StackedAI helps organizations bring AI into practical workflows with greater clarity, accountability, and human oversight. We are building governed systems for reporting, operational memory, and decision support — starting with construction and the built environment."
        cta={
          <div className="flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="inline-block rounded bg-accent px-6 py-3 text-sm font-semibold text-white"
            >
              Request an Introduction
            </Link>
            <Link
              href="/about"
              className="inline-block rounded border border-white/20 px-6 py-3 text-sm font-semibold text-white/90 hover:border-white/40"
            >
              Explore the Vision
            </Link>
          </div>
        }
      />

      <SectionBlock heading="Why StackedAI">
        <p className="mb-6">
          AI is moving quickly, but many organizations still face the same core
          questions:
        </p>
        <ul className="space-y-3 text-white/70">
          <li className="pl-4 border-l-2 border-accent">
            Can we trust what it produces?
          </li>
          <li className="pl-4 border-l-2 border-accent">
            Can we trace how decisions were made?
          </li>
          <li className="pl-4 border-l-2 border-accent">
            Can we keep humans meaningfully involved?
          </li>
          <li className="pl-4 border-l-2 border-accent">
            Can these systems fit real-world operations, not just idealized
            demos?
          </li>
        </ul>
        <p className="mt-6">
          StackedAI exists to address those questions directly. Our work is
          focused on ethical, accountable, and practical AI systems that support
          people rather than replace judgment.
        </p>
      </SectionBlock>

      <SectionBlock heading="What We Do">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <h3 className="text-lg font-semibold text-white">
              Governed AI Workflows
            </h3>
            <p className="mt-2">
              We design AI-supported systems that help teams generate reports,
              organize knowledge, support decisions, and maintain traceable
              records.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">
              Operational Memory
            </h3>
            <p className="mt-2">
              We believe important work should not disappear into fragmented
              messages, disconnected files, or black-box tools. StackedAI is
              built around structured memory, organized outputs, and clear
              accountability.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">
              Human-Centered Oversight
            </h3>
            <p className="mt-2">
              Automation should not mean loss of control. Our approach keeps
              people in the loop with clear review points, permissions, and
              auditable workflows.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">
              Industry Grounding
            </h3>
            <p className="mt-2">
              Our first focus is construction and adjacent operational
              environments — industries where precision, documentation,
              coordination, and trust matter every day.
            </p>
          </div>
        </div>
      </SectionBlock>

      <SectionBlock heading="Where We Start">
        <p className="mb-6">
          We are beginning with practical, high-value use cases such as:
        </p>
        <ul className="grid gap-3 md:grid-cols-2">
          <li className="pl-4 border-l-2 border-white/20">
            Project reporting
          </li>
          <li className="pl-4 border-l-2 border-white/20">
            Field and operations documentation
          </li>
          <li className="pl-4 border-l-2 border-white/20">
            Meeting notes and correspondence
          </li>
          <li className="pl-4 border-l-2 border-white/20">
            Administrative workflows
          </li>
          <li className="pl-4 border-l-2 border-white/20">
            Organized knowledge and document systems
          </li>
          <li className="pl-4 border-l-2 border-white/20">
            Branded outputs across PDF, document, and digital formats
          </li>
        </ul>
        <p className="mt-6">
          These are everyday needs, but they are also the foundation of trust,
          continuity, and execution.
        </p>
      </SectionBlock>

      <SectionBlock heading="How We Work">
        <p className="mb-8">
          StackedAI is being developed around four core principles:
        </p>
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <h3 className="text-lg font-semibold text-accent">Trust</h3>
            <p className="mt-2">
              Systems should be understandable, governed, and responsible.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-accent">Traceability</h3>
            <p className="mt-2">
              Important actions, outputs, and decisions should be reviewable and
              attributable.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-accent">Usefulness</h3>
            <p className="mt-2">
              AI should solve real problems for real operators in real
              environments.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-accent">
              Human Dignity
            </h3>
            <p className="mt-2">
              Technology should strengthen human judgment, not erase it.
            </p>
          </div>
        </div>
      </SectionBlock>

      <SectionBlock heading="Our Vision">
        <p className="max-w-3xl text-lg">
          Our long-term vision is to help shape a safer and more trustworthy
          future for AI across business, public-interest, and operational
          domains. We believe the next generation of intelligent systems must be
          practical enough for the field, disciplined enough for institutions,
          and ethical enough for society.
        </p>
      </SectionBlock>
    </>
  );
}
