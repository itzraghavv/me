import { Experience } from "@/lib/data/experience";
import { SectionHeading } from "./section-heading";

export function ExperienceSection() {
  return (
    <section id="experience" className="pb-16 md:pb-24">
      <SectionHeading>Experience</SectionHeading>

      <ul>
        {Experience.map((item) => (
          <li
            key={`${item.company}-${item.role}`}
            className="grid gap-1 py-5 md:grid-cols-[180px_1fr] md:gap-6"
          >
            <p className="text-xs text-muted-foreground md:pt-0.5">
              {item.period}
              <span className="md:hidden"> · </span>
              <span className="md:mt-1 md:block">{item.location}</span>
            </p>
            <div>
              <h3 className="text-sm font-semibold">
                {item.role}, {item.company}
              </h3>
              <p className="mt-1 text-[13px] leading-relaxed text-foreground/75">
                {item.description}
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-4 text-[13px] leading-relaxed text-foreground/75 marker:text-muted-foreground">
                {item.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
              <p className="mt-2.5 text-xs text-muted-foreground">
                {item.tech.join(", ")}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
