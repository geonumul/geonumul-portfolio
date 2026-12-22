import type { StaticImageData } from "next/image";

export type Figure = { image?: StaticImageData; caption: string };

export type Project = {
  slug: string;
  title: string;
  summary: string;
  year: string;
  type: string;
  role: string;
  location: string;
  tools: string;
  category: string;
  cover?: StaticImageData;
  background: string;
  problem: string;
  myRole: string;
  approach: string;
  result: string;
  learnings: string;
  figures: { context: Figure; process: Figure[]; final: Figure };
};

const placeholder: Omit<Project, "slug" | "category"> = {
  title: "[Project title]",
  summary: "[One-line summary of the project]",
  year: "[Year]",
  type: "[Type]",
  role: "[Role]",
  location: "[Location]",
  tools: "[Tools]",
  background: "[The context and the brief.]",
  problem: "[What needed solving.]",
  myRole: "[What you were responsible for.]",
  approach: "[How you worked through it: concept, process, decisions.]",
  result: "[What came out of it.]",
  learnings: "[What you took away.]",
  figures: {
    context: { caption: "[Caption]" },
    process: [{ caption: "[Caption]" }, { caption: "[Caption]" }],
    final: { caption: "[Caption]" },
  },
};

export const projects: Project[] = Array.from({ length: 6 }, (_, i) => ({
  ...placeholder,
  slug: `project-${String(i + 1).padStart(2, "0")}`,
  category: `[Category ${(i % 3) + 1}]`,
}));

export const worksIntro = "[One or two lines about the work in this section.]";
