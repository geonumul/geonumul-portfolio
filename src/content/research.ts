import type { LinkItem } from "./site";

export type Publication = {
  year: string;
  title: string;
  authors: string;
  venue: string;
  links: LinkItem[];
};

export type Entry = { when: string; title: string; where: string; note?: string };

const publication: Publication = {
  year: "[Year]",
  title: "[Paper title]",
  authors: "[Authors]",
  venue: "[Venue]",
  links: [
    { label: "PDF", href: "#publications" },
    { label: "Code", href: "#publications" },
  ],
};

export const research = {
  eyebrow: "[Field · Affiliation]",
  statement: "[Research statement in two or three sentences]",
  interests: ["[Interest]", "[Interest]", "[Interest]"],
  publications: [publication, publication, publication],
  projects: Array.from({ length: 2 }, (): Entry => ({
    when: "[Period]",
    title: "[Project title]",
    where: "[Lab or funding body]",
    note: "[Your role]",
  })),
  talks: Array.from({ length: 2 }, (): Entry => ({
    when: "[Year]",
    title: "[Talk title]",
    where: "[Event, place]",
  })),
};
