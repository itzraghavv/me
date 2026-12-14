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
            </p>
            <div>
              <h3 className="text-sm font-semibold">
                {item.role}, {item.company}
              </h3>
              <p className="mt-1 text-[13px] leading-relaxed text-foreground/75">
                {item.description}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
