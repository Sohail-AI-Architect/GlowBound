import Link from "next/link";
import { NAV_LINKS, ROUTES } from "@/lib/seo/site";
import { ThemeToggle } from "./ThemeToggle";

/** Brand orb mark (decorative). */
function OrbLogo() {
  return (
    <span
      aria-hidden="true"
      className="relative flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-electric-300 via-neon-400 to-magenta-500 shadow-glow"
    >
      <span className="h-3 w-3 rounded-full bg-white" />
      <span className="absolute inset-0 rounded-full ring-1 ring-white/40" />
    </span>
  );
}

/** Sticky site header with primary navigation and theme toggle. */
export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-void-950/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href={ROUTES.home} className="flex items-center gap-3 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-300">
          <OrbLogo />
          <span className="font-display text-lg font-bold tracking-widest text-white">GLOWBOUND</span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/5 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-300"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href={ROUTES.game}
            className="rounded-full bg-electric-400 px-4 py-2 text-sm font-semibold text-void-950 shadow-glow transition hover:bg-electric-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Play free
          </Link>
          <ThemeToggle />
        </div>
      </div>
      {/* Mobile nav (visible on small screens) */}
      <nav aria-label="Mobile navigation" className="border-t border-white/5 px-4 py-2 md:hidden">
        <div className="mx-auto flex max-w-6xl items-center gap-2 overflow-x-auto">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:bg-white/5 hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
