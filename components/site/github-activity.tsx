import { SITE } from "@/lib/data/site";
import { getGithubContributions } from "@/lib/data/github";
import { ContributionGrid } from "./contribution-grid";

export async function GithubActivity() {
  const data = await getGithubContributions(SITE.githubUser);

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

      {data && <ContributionGrid total={data.total} weeks={data.weeks} />}
    </section>
  );
}
