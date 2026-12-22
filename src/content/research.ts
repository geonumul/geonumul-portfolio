import type { LinkItem } from "./site";

export type Publication = {
  year: string;
  title: string;
  authors: string;
  venue: string;
  links: LinkItem[];
};

export type Entry = { when: string; title: string; detail: string };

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
    detail: "[Lab or funding body] · [Role]",
  })),
  talks: Array.from({ length: 2 }, (): Entry => ({
    when: "[Year]",
    title: "[Talk title]",
    detail: "[Event] · [Place]",
  })),
};
