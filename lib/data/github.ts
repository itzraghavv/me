export type ContributionDay = {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
};

export type ContributionData = {
  total: number;
  /** Weeks, each an array of up to 7 days (Sunday first). */
  weeks: ContributionDay[][];
};

type ApiDay = {
  date: string;
  contributionCount: number;
  contributionLevel:
    | "NONE"
    | "FIRST_QUARTILE"
    | "SECOND_QUARTILE"
    | "THIRD_QUARTILE"
    | "FOURTH_QUARTILE";
};

const LEVELS: Record<ApiDay["contributionLevel"], ContributionDay["level"]> = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

export async function getGithubContributions(
  user: string
): Promise<ContributionData | null> {
  try {
    const res = await fetch(
      `https://github-contributions-api.deno.dev/${user}.json`,
      { next: { revalidate: 3600 } }
    );
    if (!res.ok) return null;

    const json = (await res.json()) as {
      contributions?: ApiDay[][];
      totalContributions?: number;
    };
    if (!Array.isArray(json.contributions)) return null;

    const weeks = json.contributions.map((week) =>
      week.map((d) => ({
        date: d.date,
        count: d.contributionCount,
        level: LEVELS[d.contributionLevel] ?? 0,
      }))
    );
    const total =
      json.totalContributions ??
      weeks.flat().reduce((sum, d) => sum + d.count, 0);

    return { total, weeks };
  } catch {
    return null;
  }
}
