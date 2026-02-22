import Link from "next/link";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/onboarding", label: "Onboarding" },
  { href: "/calendar", label: "Calendario" },
  { href: "/community", label: "Community" },
  { href: "/appunti", label: "Appunti" },
  { href: "/profile", label: "Profilo" },
  { href: "/settings", label: "Impostazioni" },
];

export default function Navigation() {
  return (
    <header className="mx-auto w-full max-w-6xl px-6 pt-8 md:px-10">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-ink/10 bg-surface/80 px-5 py-4 shadow-soft backdrop-blur">
        <Link href="/" className="flex items-center gap-2 text-lg font-semibold">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl overflow-hidden">
            <img src="/logo.png" alt="UF" className="h-full w-full object-cover scale-[1.3] origin-center translate-y-[3px]" />
          </span>
          <span className="font-display text-xl tracking-tight">UniFlow</span>
        </Link>
        <nav className="flex w-full flex-wrap gap-2 text-sm md:w-auto md:justify-end">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full border border-transparent px-3 py-2 text-muted transition hover:border-ink/10 hover:bg-paper/80 hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
