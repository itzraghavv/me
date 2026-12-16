"use client";

import type { ContributionData } from "@/lib/data/github";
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

/**
 * Client component on purpose: rendered on the server, these ~370 elements
 * stream as a large tree in several chunks, and React intermittently fails
 * hydration when it reaches the grid before the last chunk arrives.
 */
export function ContributionGrid({ total, weeks }: ContributionData) {
  return (
    <div
      className="mt-3 flex gap-[3px]"
      role="img"
      aria-label={`${total} GitHub contributions in the last year`}
    >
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
  );
}
