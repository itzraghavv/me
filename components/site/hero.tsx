import Image from "next/image";
import { SITE } from "@/lib/data/site";
import { Projects, type ProjectsType } from "@/lib/data/projects";
import { cn } from "@/lib/utils";

function ShotCard({
  project,
  className,
  label,
}: {
  project?: ProjectsType;
  className?: string;
  label?: boolean;
}) {
  return (
    <div
      className={cn(
        "absolute rounded-md border-[1.5px] border-foreground/90 bg-surface p-1.5 shadow-[0_10px_30px_-12px_rgb(20_26_51/0.35)] dark:border-white/10 dark:shadow-[0_10px_30px_-10px_rgb(0_0_0/0.8)]",
        className
      )}
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[3px] bg-muted">
        {project?.image ? (
          <Image
            src={project.image}
            alt={`${project.title} screenshot`}
            fill
            sizes="300px"
            className="object-cover object-top"
          />
        ) : (
          label && (
            <span className="absolute inset-0 grid place-items-center text-[10px] text-muted-foreground">
              Drop a screenshot here
            </span>
          )
        )}
      </div>
      {label && project && (
        <p className="px-0.5 pt-1.5 pb-0.5 font-display text-[11px] font-bold">
          {project.title}
        </p>
      )}
    </div>
  );
}

function ShotStack() {
  return (
    <div
      aria-hidden
      className="relative mx-auto aspect-[4/3.2] w-full max-w-[300px] sm:max-w-[400px] md:mx-0"
    >
      <ShotCard
        project={Projects[2]}
        className="top-0 left-[2%] w-[72%] -rotate-[4deg]"
      />
      <ShotCard
        project={Projects[1]}
        className="top-[14%] right-0 w-[72%] rotate-[3deg]"
      />
      <ShotCard
        project={Projects[0]}
        label
        className="bottom-0 left-[6%] w-[72%] -rotate-[1deg]"
      />
    </div>
  );
}

export function Hero() {
  return (
    <section className="grid items-center gap-10 pt-6 pb-12 md:grid-cols-[1fr_400px] md:gap-8 md:pt-10 md:pb-16">
      <div>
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
      </div>

      <ShotStack />
    </section>
  );
}
