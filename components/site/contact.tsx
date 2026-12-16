import { FOOTER_LINKS, SITE } from "@/lib/data/site";

export function Contact() {
  return (
    <section id="contact" className="border-t-[1.5px] border-rule pt-12 md:pt-16">
      <h2 className="max-w-[30rem] font-display text-[32px] leading-[1.05] font-extrabold tracking-tight sm:text-5xl">
        Have something to build? Let&apos;s talk.
      </h2>
      <a
        href={`mailto:${SITE.email}`}
        className="mt-4 inline-block font-medium text-link underline underline-offset-4 transition-opacity hover:opacity-70 md:text-lg"
      >
        {SITE.email}
      </a>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="flex flex-col gap-3 py-10 text-xs sm:flex-row sm:items-center sm:justify-between">
      <ul className="flex items-center gap-5">
        {FOOTER_LINKS.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className={
                link.label === "Resume"
                  ? "underline underline-offset-[3px] hover:opacity-70"
                  : "hover:opacity-70"
              }
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
      <p className="text-muted-foreground">
        © {new Date().getFullYear()} {SITE.name}
      </p>
    </footer>
  );
}
