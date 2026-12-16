export type ProjectCategory = "interface" | "server" | "data";

export const CATEGORY_LABELS: Record<ProjectCategory, string> = {
  interface: "Interface",
  server: "Server",
  data: "Data",
};

export type ProjectsType = {
  title: string;
  description: string;
  tech: string[];
  categories: ProjectCategory[];
  /** Path under /public, e.g. "/projects/eduhive.png". Falls back to a placeholder. */
  image?: string;
  href?: string;
  github?: string;
};

export const Projects: ProjectsType[] = [
  {
    title: "EduHive",
    description:
      "An AI learning platform that puts videos, notes and an AI study assistant in one place.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Groq AI", "Supabase"],
    categories: ["interface", "server", "data"],
    github: "https://github.com/itzraghavv/eduhive",
    href: "https://eduhive-neon.vercel.app",
  },
  {
    title: "Finlytic",
    description:
      "An expense tracker. Log income and spending, import bank CSVs and see where the money goes.",
    tech: ["Next.js", "Hono", "Clerk", "Drizzle ORM", "Neon"],
    categories: ["interface", "server", "data"],
    github: "https://github.com/itzraghavv/finance_platform",
  },
  {
    title: "Gem Talk",
    description:
      "Upload a PDF and ask it questions. Parses the document and answers with Google Gemini.",
    tech: ["Next.js", "TypeScript", "Google Gemini", "Supabase"],
    categories: ["interface", "server", "data"],
    github: "https://github.com/itzraghavv/gem-talk",
    href: "https://gem-talk-zeta.vercel.app/",
  },
  {
    title: "http-server",
    description:
      "An HTTP server written from scratch in Go, with its own routing and static file serving.",
    tech: ["Go", "standard library"],
    categories: ["server"],
    github: "https://github.com/itzraghavv/http-server-go",
  },
];

/**
 * Shown as a dashed "Building now" row under the project list.
 * Set to `null` to hide it.
 */
export const BuildingNow: { title: string; description: string } | null = null;
