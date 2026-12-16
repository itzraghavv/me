import {
  BuildingNow,
  CATEGORY_LABELS,
  Projects,
  type ProjectCategory,
  type ProjectsType,
} from "@/lib/data/projects";
import { cn } from "@/lib/utils";
import { SectionHeading, TextLink } from "./section-heading";

const ORDER: ProjectCategory[] = ["interface", "server", "data"];

const CAT_BG: Record<ProjectCategory, string> = {
  interface: "bg-cat-interface",
  server: "bg-cat-server",
  data: "bg-cat-data",
};

function StackIcon({ categories }: { categories: ProjectCategory[] }) {
  return (
    <span
      aria-hidden
      className="flex h-[18px] w-5 shrink-0 flex-col justify-between"
    >
      {ORDER.map((cat) => (
        <span
          key={cat}
          className={cn(
            "h-1 w-full rounded-[1px]",
            categories.includes(cat) ? CAT_BG[cat] : "bg-muted-foreground/30"
          )}
        />
      ))}
    </span>
  );
}

function Legend() {
  return (
    <ul className="flex items-center gap-3 text-[11px] text-muted-foreground">
      {ORDER.map((cat) => (
        <li key={cat} className="flex items-center gap-1.5">
          <span className={cn("size-2 rounded-[2px]", CAT_BG[cat])} />
          {CATEGORY_LABELS[cat]}
        </li>
      ))}
    </ul>
  );
}

function ProjectRow({ project }: { project: ProjectsType }) {
  return (
    <li className="grid gap-x-6 gap-y-2 border-b border-border py-5 md:grid-cols-[1fr_220px] md:py-6">
      <div className="flex flex-col gap-2 md:flex-row md:gap-4">
        <span className="md:pt-1">
          <StackIcon categories={project.categories} />
        </span>
        <div>
          <h3 className="font-display text-lg font-bold tracking-tight">
            {project.title}
          </h3>
          <p className="mt-1 text-[13px] leading-relaxed text-foreground/75">
            {project.description}
          </p>
        </div>
      </div>

      <div className="text-xs md:pt-1">
        <p className="leading-relaxed text-muted-foreground">
          {project.tech.join(", ")}
        </p>
        <div className="mt-1.5 flex gap-4">
          {project.href && (
            <TextLink href={project.href} external>
              Live site
            </TextLink>
          )}
          {project.github && (
            <TextLink href={project.github} external>
              Source code
            </TextLink>
          )}
        </div>
      </div>
    </li>
  );
}

export function SelectedWork() {
  return (
    <section id="work" className="pb-14 md:pb-20">
      <SectionHeading aside={<Legend />}>Selected work</SectionHeading>

      <ul>
        {Projects.map((project) => (
          <ProjectRow key={project.title} project={project} />
        ))}
      </ul>

      {BuildingNow && (
        <div className="mt-6 rounded-md border-[1.5px] border-dashed border-muted-foreground/40 px-4 py-4">
          <p className="font-display text-sm font-bold text-foreground/70">
            Building now: {BuildingNow.title}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            {BuildingNow.description}
          </p>
        </div>
      )}
    </section>
  );
}
