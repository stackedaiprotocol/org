import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "StackedAI privacy policy — how we collect, use, and protect your data.",
};

export default function PrivacyPage() {
  return (
    <article className="section-shell py-16">
      <h1 className="text-3xl font-semibold md:text-4xl">Privacy Policy</h1>
      <p className="mt-2 text-sm text-white/60">
        Effective Date: April 24, 2026
      </p>

      <div className="mt-10 max-w-3xl space-y-10 text-white/80">
        <p>
          StackedAI respects privacy and is committed to protecting personal
          data.
        </p>

        {/* 1. Information We Collect */}
        <section>
          <h2 className="text-xl font-semibold text-white">
            1. Information We Collect
          </h2>

          <h3 className="mt-6 font-semibold text-white/90">
            Account Information
          </h3>
          <ul className="mt-2 list-disc pl-6 space-y-1">
            <li>Name</li>
            <li>Email</li>
            <li>Organization</li>
            <li>Authentication credentials</li>
          </ul>

          <h3 className="mt-6 font-semibold text-white/90">Usage Data</h3>
          <ul className="mt-2 list-disc pl-6 space-y-1">
            <li>IP address</li>
            <li>Device and browser type</li>
            <li>System interaction logs</li>
            <li>Invocation metadata</li>
          </ul>

          <h3 className="mt-6 font-semibold text-white/90">Content Data</h3>
          <ul className="mt-2 list-disc pl-6 space-y-1">
            <li>User-submitted content</li>
            <li>Generated outputs</li>
            <li>Scroll records</li>
            <li>Logs and automation traces</li>
          </ul>
        </section>

        {/* 2. How We Use Data */}
        <section>
          <h2 className="text-xl font-semibold text-white">
            2. How We Use Data
          </h2>
          <p className="mt-4">We use data to:</p>
          <ul className="mt-2 list-disc pl-6 space-y-1">
            <li>Provide and improve Services</li>
            <li>Maintain system integrity</li>
            <li>Enable traceability</li>
            <li>Provide support</li>
            <li>Comply with legal obligations</li>
          </ul>
        </section>

        {/* 3. AI Training */}
        <section>
          <h2 className="text-xl font-semibold text-white">3. AI Training</h2>
          <p className="mt-4">
            StackedAI does not use customer content to train public AI models
            without explicit consent.
          </p>
          <p className="mt-2">
            We may use anonymized and aggregated system performance data to
            improve internal functionality.
          </p>
        </section>

        {/* 4. Data Retention */}
        <section>
          <h2 className="text-xl font-semibold text-white">
            4. Data Retention
          </h2>
          <p className="mt-4">Data is retained as long as necessary to:</p>
          <ul className="mt-2 list-disc pl-6 space-y-1">
            <li>Provide Services</li>
            <li>Comply with contractual obligations</li>
            <li>Meet regulatory requirements</li>
          </ul>
          <p className="mt-2">
            Users may request deletion subject to legal limitations.
          </p>
        </section>

        {/* 5. Data Sharing */}
        <section>
          <h2 className="text-xl font-semibold text-white">
            5. Data Sharing
          </h2>
          <p className="mt-4">We do not sell personal data.</p>
          <p className="mt-2">We may share data with:</p>
          <ul className="mt-2 list-disc pl-6 space-y-1">
            <li>Cloud hosting providers</li>
            <li>Security vendors</li>
            <li>Payment processors</li>
            <li>Legal authorities when required</li>
          </ul>
        </section>

        {/* 6. International Transfers */}
        <section>
          <h2 className="text-xl font-semibold text-white">
            6. International Transfers
          </h2>
          <p className="mt-4">
            Data may be processed in jurisdictions where we operate. We implement
            appropriate safeguards where required.
          </p>
        </section>

        {/* 7. User Rights */}
        <section>
          <h2 className="text-xl font-semibold text-white">7. User Rights</h2>
          <p className="mt-4">Where applicable (GDPR, CCPA):</p>
          <p className="mt-2">You may request:</p>
          <ul className="mt-2 list-disc pl-6 space-y-1">
            <li>Access</li>
            <li>Correction</li>
            <li>Deletion</li>
            <li>Portability</li>
          </ul>
          <p className="mt-4">
            Contact:{" "}
            <a
              href="mailto:admin@stackedai.io"
              className="text-accent underline"
            >
              admin@stackedai.io
            </a>
          </p>
        </section>
      </div>
    </article>
  );
}
