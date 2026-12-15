export type ExperienceType = {
  role: string;
  company: string;
  period: string;
  location: string;
  description: string;
  highlights: string[];
  tech: string[];
};

export const Experience: ExperienceType[] = [
  {
    role: "Full stack developer",
    company: "BalanceFlo",
    period: "Feb 2026 to now",
    location: "Remote",
    description:
      "Building an ergonomics platform that helps people set up healthier workstations.",
    highlights: [
      "Worked on every step of an assessment, from scheduling and photo capture to AI analysis, expert review and the final report",
      "Build features end to end, from the web and mobile apps to the API behind them",
    ],
    tech: [
      "React",
      "TypeScript",
      "Flutter",
      "NestJS",
      "PostgreSQL",
      "Docker",
    ],
  },
];
