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

const LEVELS = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
} as const;

type ApiResponse = {
  data?: {
    user: {
      contributionsCollection: {
        contributionCalendar: {
          totalContributions: number;
          weeks: {
            contributionDays: {
              date: string;
              contributionCount: number;
              contributionLevel: keyof typeof LEVELS;
            }[];
          }[];
        };
      };
    } | null;
  };
  errors?: { message: string }[];
};

// With no dates given, GitHub returns the past 12 months.
const QUERY = `
  query ($login: String!) {
    user(login: $login) {
      contributionsCollection {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              date
              contributionCount
              contributionLevel
            }
          }
        }
      }
    }
  }
`;

/**
 * Reads the contribution calendar from GitHub's official API, refreshed hourly.
 * Needs GITHUB_TOKEN in .env.local and in the host's environment variables.
 * Returns null when it is missing or the request fails.
 */
export async function getGithubContributions(
  login: string
): Promise<ContributionData | null> {
  const token = process.env.GITHUB_TOKEN;
  if (!token) {
    console.warn("GITHUB_TOKEN is not set, so the GitHub chart is hidden.");
    return null;
  }

  try {
    const res = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ query: QUERY, variables: { login } }),
      next: { revalidate: 3600 },
    });
    if (!res.ok) throw new Error(`GitHub responded with ${res.status}`);

    const json = (await res.json()) as ApiResponse;
    const calendar =
      json.data?.user?.contributionsCollection.contributionCalendar;
    if (!calendar) {
      throw new Error(json.errors?.[0]?.message ?? "No contribution data");
    }

    return {
      total: calendar.totalContributions,
      weeks: calendar.weeks.map((week) =>
        week.contributionDays.map((day) => ({
          date: day.date,
          count: day.contributionCount,
          level: LEVELS[day.contributionLevel] ?? 0,
        }))
      ),
    };
  } catch (error) {
    console.error("Could not load GitHub contributions:", error);
    return null;
  }
}
