import type { StaticImageData } from "next/image";

export type LinkItem = { label: string; href: string };

export const site = {
  name: "Ko Geon",
  brand: "Geon Ko Works",
  title: "Spatial Design, AI Research | Geon Ko Works",
  description: "Portfolio of Ko Geon. Spatial design projects and AI research.",
  role: "[Role · Field]",
  statement: "[One-line statement: what you design and what you study]",
  intro: "[Short introduction, two or three sentences.]",
  keywords: ["[Keyword]", "[Keyword]", "[Keyword]"],
  portrait: undefined as StaticImageData | undefined,
  email: "[your@email]",
  links: [
    { label: "GitHub", href: "https://github.com/geonumul" },
    { label: "[Link]", href: "#contact" },
    { label: "[Link]", href: "#contact" },
  ] as LinkItem[],
};

export const emailHref = site.email.startsWith("[") ? "#contact" : `mailto:${site.email}`;
