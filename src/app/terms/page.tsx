import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "StackedAI terms of service governing use of the platform and services.",
};

export default function TermsPage() {
  return (
    <article className="section-shell py-16">
      <h1 className="text-3xl font-semibold md:text-4xl">Terms of Service</h1>
      <p className="mt-2 text-sm text-white/60">
        Effective Date: April 24, 2026 &middot; Last Updated: April 24, 2026
      </p>

      <div className="mt-10 max-w-3xl space-y-10 text-white/80">
        <p>
          These Terms of Service (&ldquo;Terms&rdquo;) govern access to and use
          of the StackedAI platform, websites, APIs, software, tools, and
          related services (collectively, the &ldquo;Services&rdquo;) provided
          by AUMX LLC (&ldquo;StackedAI,&rdquo; &ldquo;Company,&rdquo;
          &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;).
        </p>
        <p>
          By accessing or using the Services, you agree to be legally bound by
          these Terms.
        </p>

        {/* 1. Eligibility */}
        <section>
          <h2 className="text-xl font-semibold text-white">1. Eligibility</h2>
          <p className="mt-4">
            You must be at least 18 years old and legally capable of entering
            into binding agreements to use the Services. If you are using the
            Services on behalf of an organization, you represent that you have
            authority to bind that organization.
          </p>
        </section>

        {/* 2. Description of Services */}
        <section>
          <h2 className="text-xl font-semibold text-white">
            2. Description of Services
          </h2>
          <p className="mt-4">
            StackedAI provides modular artificial intelligence infrastructure,
            agent frameworks, structured cognition systems, logging tools,
            automated publishing systems, governance layers, and related software
            platforms.
          </p>
          <p className="mt-2">Services may include:</p>
          <ul className="mt-2 list-disc pl-6 space-y-1">
            <li>AI-generated outputs</li>
            <li>Structured automation and reporting</li>
            <li>Memory logging and traceability systems</li>
            <li>API integrations</li>
            <li>Enterprise workflow orchestration</li>
          </ul>
          <p className="mt-2">
            StackedAI reserves the right to modify, suspend, or discontinue any
            portion of the Services at any time.
          </p>
        </section>

        {/* 3. AI & Automated Systems */}
        <section>
          <h2 className="text-xl font-semibold text-white">
            3. Artificial Intelligence &amp; Automated Systems
          </h2>
          <p className="mt-4">
            The Services utilize artificial intelligence systems that generate
            outputs algorithmically.
          </p>
          <p className="mt-2">You acknowledge and agree:</p>
          <ol className="mt-2 list-decimal pl-6 space-y-1">
            <li>Outputs may be inaccurate, incomplete, or unsuitable.</li>
            <li>
              AI-generated outputs do not constitute legal, medical, financial,
              or professional advice.
            </li>
            <li>
              You are solely responsible for reviewing, validating, and approving
              outputs prior to reliance or publication.
            </li>
            <li>
              Certain features may operate autonomously when enabled by you.
            </li>
          </ol>
          <p className="mt-2">
            StackedAI disclaims responsibility for reliance on AI-generated
            outputs.
          </p>
        </section>

        {/* 4. Automated Publishing */}
        <section>
          <h2 className="text-xl font-semibold text-white">
            4. Automated Publishing &amp; Invocation Controls
          </h2>
          <p className="mt-4">
            Certain Services may allow automated execution, reporting, or
            publishing.
          </p>
          <p className="mt-2">If you enable automation:</p>
          <ul className="mt-2 list-disc pl-6 space-y-1">
            <li>
              You expressly authorize automated generation and distribution.
            </li>
            <li>
              You assume responsibility for supervising automation settings.
            </li>
            <li>
              You acknowledge that automated actions may occur without manual
              confirmation.
            </li>
            <li>
              You may disable automation unless restricted by enterprise
              contract.
            </li>
          </ul>
          <p className="mt-2">
            StackedAI is not responsible for consequences of user-enabled
            autonomous publishing.
          </p>
        </section>

        {/* 5. User Responsibilities */}
        <section>
          <h2 className="text-xl font-semibold text-white">
            5. User Responsibilities
          </h2>
          <p className="mt-4">You agree not to:</p>
          <ul className="mt-2 list-disc pl-6 space-y-1">
            <li>Use the Services for unlawful purposes.</li>
            <li>
              Generate illegal, harmful, abusive, or fraudulent content.
            </li>
            <li>Attempt to bypass security controls.</li>
            <li>Interfere with system integrity.</li>
            <li>Reverse engineer proprietary systems.</li>
            <li>Misrepresent authorship or system provenance.</li>
          </ul>
          <p className="mt-2">
            You remain solely responsible for content created, deployed, or
            distributed using the Services.
          </p>
        </section>

        {/* 6. Intellectual Property */}
        <section>
          <h2 className="text-xl font-semibold text-white">
            6. Intellectual Property
          </h2>

          <h3 className="mt-6 font-semibold text-white/90">
            6.1 User Content
          </h3>
          <p className="mt-2">
            You retain ownership of content you submit or generate using the
            Services.
          </p>
          <p className="mt-2">
            You grant StackedAI a non-exclusive, worldwide, royalty-free license
            to host, process, store, and render such content solely for
            providing and improving the Services.
          </p>

          <h3 className="mt-6 font-semibold text-white/90">
            6.2 Company Property
          </h3>
          <p className="mt-2">
            All system architecture, frameworks, documentation, branding, code,
            models, templates, and infrastructure remain the exclusive property
            of StackedAI.
          </p>
          <p className="mt-2">
            No license is granted except as expressly stated herein.
          </p>
        </section>

        {/* 7. Logging & Traceability */}
        <section>
          <h2 className="text-xl font-semibold text-white">
            7. Logging &amp; Traceability
          </h2>
          <p className="mt-4">
            StackedAI systems may generate structured logs, invocation records,
            metadata traces, and system activity histories.
          </p>
          <p className="mt-2">These logs:</p>
          <ul className="mt-2 list-disc pl-6 space-y-1">
            <li>Are system-generated records.</li>
            <li>May be used for auditing, compliance, and security.</li>
            <li>
              Do not constitute legally binding certification unless expressly
              agreed in writing.
            </li>
          </ul>
          <p className="mt-2">
            Users are responsible for compliance with recordkeeping obligations.
          </p>
        </section>

        {/* 8. Data Security */}
        <section>
          <h2 className="text-xl font-semibold text-white">
            8. Data Security
          </h2>
          <p className="mt-4">
            StackedAI implements reasonable administrative, technical, and
            physical safeguards designed to protect data. However, no system can
            guarantee absolute security.
          </p>
        </section>

        {/* 9. Confidentiality */}
        <section>
          <h2 className="text-xl font-semibold text-white">
            9. Confidentiality
          </h2>
          <p className="mt-4">
            Where applicable, StackedAI will treat non-public customer data as
            confidential and will not disclose it except:
          </p>
          <ul className="mt-2 list-disc pl-6 space-y-1">
            <li>To authorized subprocessors</li>
            <li>As required by law</li>
            <li>As necessary to provide the Services</li>
          </ul>
          <p className="mt-2">
            Enterprise agreements may include additional confidentiality
            provisions.
          </p>
        </section>

        {/* 10. Disclaimer of Warranties */}
        <section>
          <h2 className="text-xl font-semibold text-white">
            10. Disclaimer of Warranties
          </h2>
          <p className="mt-4 uppercase text-sm">
            The Services are provided &ldquo;as is&rdquo; and &ldquo;as
            available.&rdquo;
          </p>
          <p className="mt-2 uppercase text-sm">
            StackedAI disclaims all warranties, express or implied, including
            merchantability, fitness for a particular purpose, and
            non-infringement.
          </p>
        </section>

        {/* 11. Limitation of Liability */}
        <section>
          <h2 className="text-xl font-semibold text-white">
            11. Limitation of Liability
          </h2>
          <p className="mt-4">
            To the maximum extent permitted by law, StackedAI shall not be
            liable for:
          </p>
          <ul className="mt-2 list-disc pl-6 space-y-1">
            <li>
              Indirect, incidental, special, consequential, or punitive damages
            </li>
            <li>Loss of revenue, profits, data, or business opportunity</li>
            <li>Reliance on AI-generated outputs</li>
            <li>User-enabled automated actions</li>
          </ul>
          <p className="mt-2">
            Aggregate liability shall not exceed amounts paid to StackedAI in
            the preceding twelve (12) months.
          </p>
        </section>

        {/* 12. Termination */}
        <section>
          <h2 className="text-xl font-semibold text-white">
            12. Termination
          </h2>
          <p className="mt-4">
            StackedAI may suspend or terminate access for:
          </p>
          <ul className="mt-2 list-disc pl-6 space-y-1">
            <li>Violation of these Terms</li>
            <li>Security risks</li>
            <li>Non-payment</li>
            <li>Illegal use</li>
          </ul>
          <p className="mt-2">
            Users may terminate their accounts at any time.
          </p>
        </section>

        {/* 13. Governing Law */}
        <section>
          <h2 className="text-xl font-semibold text-white">
            13. Governing Law
          </h2>
          <p className="mt-4">
            These Terms shall be governed by the laws of the State of
            California, without regard to conflict of law principles.
          </p>
        </section>

        {/* 14. Changes to Terms */}
        <section>
          <h2 className="text-xl font-semibold text-white">
            14. Changes to Terms
          </h2>
          <p className="mt-4">
            We may update these Terms periodically. Continued use constitutes
            acceptance of updated Terms.
          </p>
        </section>
      </div>
    </article>
  );
}
