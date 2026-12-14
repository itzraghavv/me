import Link from "next/link";
import { NAV_LINKS, SITE } from "@/lib/data/site";
import { ThemeToggle } from "@/components/theme-switch";

export function Navbar() {
  return (
    <header className="flex flex-col gap-2 py-6 sm:flex-row sm:items-center sm:justify-between md:py-8">
      <Link
        href="/"
        className="font-display text-base font-extrabold tracking-tight"
      >
        {SITE.handle}
      </Link>

      <nav className="flex items-center gap-4 text-sm sm:gap-6">
        {NAV_LINKS.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="transition-opacity hover:opacity-60"
          >
            {item.label}
          </a>
        ))}
        <a
          href={SITE.resume}
          target="_blank"
          rel="noreferrer"
          className="font-medium text-link underline underline-offset-[3px] transition-opacity hover:opacity-70 dark:no-underline dark:font-semibold"
        >
          Resume
        </a>
        <ThemeToggle />
      </nav>
    </header>
  );
}
