import type { StaticImageData } from "next/image";
import type { Entry } from "./research";
import type { LinkItem } from "./site";

const repeat = (count: number, entry: Entry): Entry[] => Array.from({ length: count }, () => entry);

export const about = {
  eyebrow: "[Role · Field]",
  bio: "[Bio: who you are, what you do and where you are headed.]",
  summary: "[Who you are and what you do, in three or four sentences.]",
  portrait: undefined as StaticImageData | undefined,
  cv: { label: "Download CV", href: "#top" } as LinkItem,
  link: { label: "[Link]", href: "#top" } as LinkItem,
  strengths: Array.from({ length: 3 }, () => ({ title: "[Core strength]", detail: "[One line on it]" })),
  experience: repeat(2, { when: "[Period]", title: "[Role]", detail: "[Organization]" }),
  education: repeat(1, { when: "[Period]", title: "[Degree]", detail: "[University] · [Major]" }),
  awards: repeat(3, { when: "[Year]", title: "[Award]", detail: "[Awarding body]" }),
  activities: repeat(3, { when: "[Period]", title: "[Activity or role]", detail: "[Organization]" }),
  skills: Array.from({ length: 3 }, () => ({ group: "[Group]", items: ["[Tool]", "[Tool]", "[Tool]", "[Tool]"] })),
};
