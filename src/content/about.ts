import type { Entry } from "./research";
import type { LinkItem } from "./site";

const repeat = (count: number, entry: Entry): Entry[] => Array.from({ length: count }, () => entry);

export const about = {
  eyebrow: "[Role · Field]",
  bio: "[Bio: who you are, what you do and where you are headed.]",
  cv: { label: "Download CV", href: "#top" } as LinkItem,
  link: { label: "[Link]", href: "#top" } as LinkItem,
  experience: repeat(2, { when: "[Period]", title: "[Role]", where: "[Organization]", note: "[What you did, in one line]" }),
  education: repeat(2, { when: "[Period]", title: "[University]", where: "[Degree, major]", note: "[Lab or focus]" }),
  awards: repeat(3, { when: "[Year]", title: "[Award]", where: "[Awarding body]" }),
  activities: repeat(3, { when: "[Period]", title: "[Activity or role]", where: "[Organization]" }),
  skills: Array.from({ length: 3 }, () => ({ group: "[Group]", items: ["[Tool]", "[Tool]", "[Tool]", "[Tool]"] })),
};
