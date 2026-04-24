import { PageHero } from "@/components/PageHero";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with StackedAI to learn more or request an introduction.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        headline="Get in Touch"
        subhead="Whether you are exploring AI for your organization, interested in collaboration, or simply want to learn more — we would be glad to hear from you."
      />

      <section className="py-16">
        <div className="section-shell max-w-2xl">
          <h2 className="text-2xl font-semibold">Request an Introduction</h2>
          <p className="mt-4 text-white/80">
            StackedAI is in active development. If you would like to discuss our
            work, explore a potential partnership, or learn about early access,
            please reach out directly.
          </p>
          <a
            href="mailto:admin@stackedai.io"
            className="mt-8 inline-block rounded bg-accent px-6 py-3 text-sm font-semibold text-white"
          >
            admin@stackedai.io
          </a>
        </div>
      </section>
    </>
  );
}
