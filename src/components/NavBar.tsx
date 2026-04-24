import Link from "next/link";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/logboss", label: "LogBoss" },
  { href: "/axis", label: "Axis" },
  { href: "/about", label: "About" },
  { href: "#", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export function NavBar() {
  return (
    <header className="border-b border-white/10 bg-[#0A1222]/95">
      <nav className="section-shell flex items-center justify-between py-5">
        <Link href="/" className="text-lg font-semibold">StackedAI</Link>
        <ul className="flex flex-wrap items-center gap-5 text-sm text-white/90">
          {navLinks.map((l) => (
            <li key={l.href}><Link href={l.href} className="hover:text-[#D48A43]">{l.label}</Link></li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
