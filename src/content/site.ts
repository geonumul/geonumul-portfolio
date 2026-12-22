export type LinkItem = { label: string; href: string };

export const site = {
  name: "Geon",
  description: "Portfolio of Geon.",
  role: "[Role · Field]",
  statement: "[One-line statement: what you design and what you study]",
  intro: "[Short introduction, two or three sentences.]",
  keywords: ["[Keyword]", "[Keyword]", "[Keyword]"],
  email: { label: "[your@email]", href: "#contact" } as LinkItem,
  links: [
    { label: "GitHub", href: "https://github.com/geonumul" },
    { label: "[Link]", href: "#contact" },
    { label: "[Link]", href: "#contact" },
  ] as LinkItem[],
};
