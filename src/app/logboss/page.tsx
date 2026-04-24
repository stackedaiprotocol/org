import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { SectionBlock } from "@/components/SectionBlock";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "LogBoss",
  description:
    "LogBoss by StackedAI — field operations tool for logs, reporting, and operational clarity in construction.",
};

const tiers = [
  {
    name: "Free",
    label: "Site Essentials",
    price: "$0",
    period: "",
    features: [
      "Communication Threads",
      "Safety Hub",
      "1 active project",
      "Up to 5 users",
      "Basic support",
    ],
    cta: "Get Free",
  },
  {
    name: "Pro",
    label: "AI for the Field",
    price: "$20",
    period: "/user/mo",
    features: [
      "Core AI (Risk, PM Digest, Incident)",
      "Light Mastering",
      "3 active projects",
      "Unlimited billed users",
      "Basic FX",
      "Email support",
    ],
    cta: "Start Pro",
    highlighted: true,
  },
  {
    name: "Business",
    label: "Orchestrated Teams",
    price: "$49",
    period: "/user/mo",
    features: [
      "Council Lite",
      "Conductor",
      "Backplane View",
      "Standard FX & API",
      "Unlimited projects",
      "Priority support",
    ],
    cta: "Try Business",
  },
  {
    name: "Enterprise",
    label: "Governed at Scale",
    price: "Custom",
    period: "",
    features: [
      "SSO / SAML / SCIM",
      "Data Residency (US/EU)",
      "Configurable Mastering",
      "Compliance packs",
      "24/7 support with SLA",
    ],
    cta: "Talk to Sales",
  },
];

export default function LogBossPage() {
  return (
    <>
      <PageHero
        headline="LogBoss"
        subhead="A practical field operations tool for logs, reporting, and operational clarity. Free for site teams. Pro AI when you need it."
        cta={
          <a
            href="mailto:admin@stackedai.io"
            className="inline-block rounded bg-accent px-6 py-3 text-sm font-semibold text-white"
          >
            Request a Demo
          </a>
        }
      />

      <SectionBlock heading="Built for Construction Teams">
        <p>
          LogBoss is the practical wedge product from StackedAI. It focuses on
          the everyday needs of field teams: daily logs, safety records,
          reporting workflows, and operational clarity. Threads and Safety Hub
          are free. Upgrade when you need AI-powered operations, council
          orchestration, and deeper integrations.
        </p>
      </SectionBlock>

      <section className="border-b border-white/10 py-16">
        <div className="section-shell">
          <h2 className="text-2xl font-semibold md:text-3xl">Plans</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {tiers.map((tier) => (
              <div
                key={tier.name}
                className={`rounded-lg border p-6 ${
                  tier.highlighted
                    ? "border-accent bg-white/5"
                    : "border-white/10"
                }`}
              >
                <p className="text-sm text-white/60">{tier.label}</p>
                <h3 className="mt-1 text-xl font-semibold">{tier.name}</h3>
                <p className="mt-3">
                  <span className="text-2xl font-bold">{tier.price}</span>
                  {tier.period && (
                    <span className="text-sm text-white/60">
                      {tier.period}
                    </span>
                  )}
                </p>
                <ul className="mt-6 space-y-2 text-sm text-white/70">
                  {tier.features.map((f) => (
                    <li key={f} className="pl-3 border-l border-white/20">
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-6">
                  <Link
                    href="/contact"
                    className={`inline-block w-full rounded py-2 text-center text-sm font-semibold ${
                      tier.highlighted
                        ? "bg-accent text-white"
                        : "border border-white/20 text-white/90 hover:border-white/40"
                    }`}
                  >
                    {tier.cta}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SectionBlock heading="Add-Ons">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-lg border border-white/10 p-6">
            <h3 className="text-lg font-semibold text-white">
              Axis Suite
            </h3>
            <p className="mt-1 text-sm text-white/60">
              Design &amp; Estimating
            </p>
            <p className="mt-3 text-white/70">
              Pricing TBD
            </p>
          </div>
          <div className="rounded-lg border border-white/10 p-6">
            <h3 className="text-lg font-semibold text-white">
              Milestone Suite
            </h3>
            <p className="mt-1 text-sm text-white/60">
              Ledger &amp; Compliance
            </p>
            <p className="mt-3 text-white/70">
              Per-seat: $29/user/mo &middot; Per-project: $199/project/mo
            </p>
          </div>
        </div>
      </SectionBlock>
    </>
  );
}
