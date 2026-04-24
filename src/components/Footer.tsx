import Link from "next/link";

const footerLinks = [
  { href: "/logboss", label: "LogBoss" },
  { href: "/axis", label: "Axis" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms and Conditions" },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="section-shell py-10">
        <ul className="flex flex-wrap gap-5 text-sm text-white/85">
          {footerLinks.map((l) => (
            <li key={l.href}><Link href={l.href} className="hover:text-[#D48A43]">{l.label}</Link></li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-white/70">
          StackedAI builds software for the Construction Guild.<br />
          Practical systems for field execution and operational control.
        </p>
      </div>
    </footer>
  );
}
