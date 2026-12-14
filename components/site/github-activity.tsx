import { SITE } from "@/lib/data/site";
import { getGithubContributions } from "@/lib/data/github";
import { cn } from "@/lib/utils";

const LEVEL_CLASS = [
  "bg-level-0",
  "bg-level-1",
  "bg-level-2",
  "bg-level-3",
  "bg-level-4",
] as const;

// How many of the most recent weeks to show per breakpoint.
const MOBILE_WEEKS = 18;
const TABLET_WEEKS = 32;

export async function GithubActivity() {
  const data = await getGithubContributions(SITE.githubUser);
  const weeks = data?.weeks ?? [];

  return (
    <section className="border-t-[1.5px] border-rule pt-3 pb-14 md:pb-20">
      <div className="flex items-center justify-between gap-4 text-xs">
        <p className="font-semibold">
          {data ? (
            <>
              {data.total.toLocaleString()} contributions
              <span className="hidden sm:inline"> in the last year</span>
            </>
          ) : (
            "GitHub activity"
          )}
        </p>
        <a
          href={SITE.github}
          target="_blank"
          rel="noreferrer"
          className="font-medium text-link underline underline-offset-[3px] hover:opacity-70"
        >
          github.com/{SITE.githubUser}
        </a>
      </div>

      {weeks.length > 0 ? (
        <div className="mt-3 flex gap-[3px]" role="img" aria-label={`${data?.total} GitHub contributions in the last year`}>
          {weeks.map((week, i) => {
            const fromEnd = weeks.length - i;
            return (
              <div
                key={week[0]?.date ?? i}
                className={cn(
                  "flex min-w-0 flex-1 flex-col gap-[3px]",
                  fromEnd > MOBILE_WEEKS && "hidden sm:flex",
                  fromEnd > TABLET_WEEKS && "sm:hidden md:flex"
                )}
              >
                {week.map((day) => (
                  <span
                    key={day.date}
                    title={`${day.count} contributions on ${day.date}`}
                    className={cn(
                      "aspect-square w-full rounded-[2px]",
                      LEVEL_CLASS[day.level]
                    )}
                  />
                ))}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="mt-3 h-24 rounded-md bg-level-0" />
      )}
    </section>
  );
}
