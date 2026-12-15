import { SITE } from "@/lib/data/site";

export function Hero() {
  return (
    <section className="pt-6 pb-12 md:pt-10 md:pb-16">
      <h1 className="font-display text-5xl leading-[0.95] font-extrabold tracking-tight sm:text-6xl md:text-[64px]">
        Raghav
        <br />
        Tandulkar
      </h1>
      <p className="mt-5 max-w-[22rem] text-[15px] leading-relaxed text-foreground/80">
        {SITE.tagline}
      </p>
      <div className="mt-6 flex items-center gap-5">
        <a
          href="#work"
          className="inline-flex h-9 items-center rounded-md bg-brand px-4 text-sm font-medium text-brand-foreground transition-opacity hover:opacity-90"
        >
          See my work
        </a>
        <a
          href={`mailto:${SITE.email}`}
          className="text-sm font-medium underline underline-offset-[3px] transition-opacity hover:opacity-70"
        >
          Email me
        </a>
      </div>
    </section>
  );
}
