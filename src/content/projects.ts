import type { StaticImageData } from "next/image";
import arcadeFull from "@/assets/archi-arcade-full.jpg";
import arcadeHome from "@/assets/archi-arcade-home.png";
import reformSun from "@/assets/reform-sun-wind.png";
import boothDay from "@/assets/sumgumeong-day.jpg";
import boothFortune from "@/assets/sumgumeong-fortune.jpg";
import boothMailbox from "@/assets/sumgumeong-mailbox.jpg";
import boothNight from "@/assets/sumgumeong-night.jpg";
import boothPair from "@/assets/sumgumeong-pair.jpg";
import siteDay from "@/assets/sumgumeong-site-day.jpg";
import siteNight from "@/assets/sumgumeong-site-night.jpg";
import toolboxHome from "@/assets/toolbox-home.jpg";
import toolboxMenu from "@/assets/toolbox-menu.jpg";
import toolboxThumb from "@/assets/toolbox-thumb.jpg";
import type { LinkItem } from "./site";

export type Figure = { image: StaticImageData; alt: string; caption: string };

export type Block =
  | { kind: "text"; title: string; text: string }
  | { kind: "figures"; items: Figure[]; ratio?: string };

export type Project = {
  slug: string;
  title: string;
  summary: string;
  year: string;
  type: string;
  category: string;
  cover: StaticImageData;
  coverAlt: string;
  thumb?: StaticImageData;
  meta: [label: string, value: string][];
  link?: LinkItem;
  blocks: Block[];
};

export const projects: Project[] = [
  {
    slug: "sumgumeong",
    title: "Sumgumeong",
    summary:
      "An abandoned smoking shelter in front of the university library, turned into a soundproof booth where students can let the stress out.",
    year: "2026",
    type: "Campus space proposal",
    category: "Spatial design",
    cover: boothNight,
    coverAlt: "Concept visual of the booth glowing at night among trees, with the university emblem on its glass",
    meta: [
      ["Year", "2026"],
      ["Team", "Four people"],
      ["Site", "Central library, The Catholic University of Korea"],
      ["Recognition", "Top Excellence Award, 5th CUK Innovation Idea Competition"],
    ],
    blocks: [
      {
        kind: "text",
        title: "Brief",
        text: "The 5th CUK Innovation Idea Competition gave teams a single day to bring a dead space on campus back to life: briefing in the morning, final presentation at six in the evening.",
      },
      {
        kind: "text",
        title: "Site",
        text: "A timber and glass shelter in front of the central library. It was the smoking area until a new one opened behind the building, and since then it has had no assigned use and nobody in charge of it. We found cleaning tools and fallen leaves inside, trees and window film blocking the view from both the road and the library, and no lighting at night. Of the 42 students we surveyed, more than half had never noticed it.",
      },
      {
        kind: "figures",
        ratio: "4 / 3",
        items: [
          { image: siteDay, alt: "The existing timber and glass shelter among trees in daylight", caption: "The shelter by day." },
          { image: siteNight, alt: "The same shelter at night, barely lit", caption: "After dark it has no lighting of its own." },
        ],
      },
      {
        kind: "text",
        title: "Reading the problem",
        text: "We framed the shelter with broken windows theory and CPTED (crime prevention through environmental design). Three of the five CPTED principles were missing here: natural surveillance, territorial reinforcement and maintenance. The structure already has walls, a roof, electricity and a paved path, so leaving it empty also wastes a good spot.",
      },
      {
        kind: "text",
        title: "Proposal",
        text: "Keep the structure and change what happens inside. Sumgumeong, Korean for a breathing hole, is a soundproof booth for shouting the stress out, next to the building where study pressure runs highest. Nothing is demolished or rebuilt. The exterior and the existing services stay, which keeps cost and waste low.",
      },
      {
        kind: "figures",
        items: [
          {
            image: boothPair,
            alt: "Two night views of the refitted booth with desks and chairs inside",
            caption: "Sumgumeong No. 1: the existing frame refitted as a soundproof booth. Concept visual.",
          },
        ],
      },
      {
        kind: "text",
        title: "Operation",
        text: "The booth runs unmanned. Students check in with the QR code of their mobile library card, a microphone measures loudness only, and each visit is logged so a monthly ranking can be drawn up. The light stays on after hours, so the booth doubles as a lamp for a dark corner. A randomized field study in New York public housing found that added street lighting cut serious outdoor crime at night by at least 36%.",
      },
      {
        kind: "text",
        title: "Growing the idea",
        text: "The same booth can hold other programmes depending on where it stands: a slow mailbox for letters to a future self, or a fortune draw on the way to class. Each one rests on published research, on expressive writing, future self-continuity and self-efficacy. Each also brings light and people to a neglected corner, which is one more CPTED principle, activity support.",
      },
      {
        kind: "figures",
        ratio: "4 / 3",
        items: [
          { image: boothMailbox, alt: "The booth at night fitted out with a red mailbox and shelves", caption: "Slow mailbox. Concept visual." },
          { image: boothFortune, alt: "The booth at night with two fortune machines inside", caption: "Fortune draw. Concept visual." },
        ],
      },
      {
        kind: "figures",
        items: [
          {
            image: boothDay,
            alt: "Three daytime views of students using the booth for a fortune draw, shouting and writing letters",
            caption: "The three programmes in daylight. Concept visual.",
          },
        ],
      },
      {
        kind: "text",
        title: "Result",
        text: "Top Excellence Award at the 5th CUK Innovation Idea Competition, September 2026. The hardest question from the jury was whether walking into a shouting booth tells everyone you are stressed. Our answer was the programme mix: when the same booth also holds a mailbox or a fortune draw, stepping inside says nothing about why you came.",
      },
    ],
  },
  {
    slug: "archi-arcade",
    title: "ARCHI ARCADE",
    summary:
      "An online arcade for exhausted architecture students: short quiz games to play alone or in live rooms, between all-nighters.",
    year: "2026",
    type: "Web game platform",
    category: "Web",
    cover: arcadeHome,
    coverAlt: "Pixel-art home screen of ARCHI ARCADE with four game tiles",
    meta: [
      ["Year", "2026"],
      ["Role", "Design and development"],
      ["Built with", "Next.js, Vercel"],
      ["Status", "Live, v1.5"],
    ],
    link: { label: "archiarcade.com", href: "https://archiarcade.com" },
    blocks: [
      {
        kind: "text",
        title: "Idea",
        text: "A place to procrastinate on purpose. The site introduces itself as the official procrastination arcade for exhausted architecture students: gather round, play one round, then back to your models.",
      },
      {
        kind: "text",
        title: "Games",
        text: "The home screen leads with three games: Archi Balance Game, a set of would-you-rather questions for architecture students; Guess the Architect, a quiz on who designed which building; and Studio Liar Game, a bluffing game for groups. Questions are drawn at random on every run.",
      },
      {
        kind: "figures",
        items: [
          {
            image: arcadeFull,
            alt: "Full home screen with the game cabinet, a live feed panel and a player card",
            caption: "Home screen: game cabinet, live feed and player card.",
          },
        ],
      },
      {
        kind: "text",
        title: "Playing together",
        text: "Play as a guest, or sign up with a nickname to keep your record and title. A host opens a room with a code and sets the time limit and the number of questions, and friends join with the code. The interface comes in nine languages, and students can verify a school email to earn a badge and count toward their school's ranking.",
      },
      {
        kind: "text",
        title: "Community",
        text: "Players suggest the next game on a request board and report unfair questions in the question workshop, so the question bank is edited by the people who play it.",
      },
    ],
  },
  {
    slug: "toolbox",
    title: "TOOLBOX",
    summary: "Website for TOOLBOX, the architecture software study group I led at The Catholic University of Korea.",
    year: "2025",
    type: "Club website",
    category: "Web",
    cover: toolboxHome,
    thumb: toolboxThumb,
    coverAlt: "TOOLBOX home page: a large black wordmark over a field of dots",
    meta: [
      ["Year", "2025"],
      ["Role", "Design and development"],
      ["Built with", "Vite, Vercel"],
      ["Status", "Live"],
    ],
    link: { label: "cuk-toolbox.com", href: "https://cuk-toolbox.com" },
    blocks: [
      {
        kind: "text",
        title: "Context",
        text: "TOOLBOX is a study group for architecture software in the Department of Spatial Design & Consumer Studies. I was its president in 2025, and I designed and built its website.",
      },
      {
        kind: "text",
        title: "Site",
        text: "It gathers the group's gallery, schedule, team and archive in one place, and carries the recruiting call for spatial designers, researchers and creative coders. The home page is built around the wordmark over a field of dots.",
      },
      {
        kind: "figures",
        items: [
          { image: toolboxMenu, alt: "Full-screen menu listing Home, Gallery, Schedule, Team and Archive", caption: "Full-screen menu." },
        ],
      },
    ],
  },
  {
    slug: "sindeok-ri-village-hall",
    title: "Sindeok-ri Village Hall",
    summary:
      "After the 2025 wildfires in North Gyeongsang, a village hall in Andong is reformed into a community base, with housing that becomes shelter when disaster strikes.",
    year: "2025",
    type: "Competition proposal",
    category: "Spatial design",
    cover: reformSun,
    coverAlt: "Ground-floor plan of the hall and housing with hand-drawn sun path and wind arrows",
    meta: [
      ["Year", "2025"],
      ["Role", "Case studies, zoning, rendering, in a team of two"],
      ["Site", "Sindeok-ri, Imha-myeon, Andong"],
      ["Tools", "Rhino, V-Ray, SketchUp, Illustrator"],
    ],
    blocks: [
      {
        kind: "text",
        title: "Brief",
        text: "A proposal for RE:FORM, New Life for Old Spaces, an ideas competition on reusing existing buildings, presented on a single A2 board.",
      },
      {
        kind: "text",
        title: "Background",
        text: "In March 2025 wildfires swept through North Gyeongsang Province. Rural villages that were already small and ageing lost their houses, and residents moved into container shelters they could use only for a limited time. When people cannot come back, a village does not just shrink. It disappears.",
      },
      {
        kind: "text",
        title: "Site",
        text: "The village hall of Sindeok-ri in Imha-myeon, Andong. The houses and farms around it burned, and the hall, a single room with a television and a small kitchen, was left without a role. Apple orchards and a river are close by, and a university and an agricultural centre bring a steady flow of people.",
      },
      {
        kind: "text",
        title: "Concept",
        text: "Reform the hall instead of replacing it, and build housing in front of it. The hall becomes a community base. Part of it turns into a workshop where local apples are processed and branded, starting with apple soju, and part stays a living room for elderly residents. The housing is home to young people in ordinary times and a temporary shelter in a disaster.",
      },
      {
        kind: "figures",
        items: [
          {
            image: reformSun,
            alt: "Ground-floor plan annotated by hand with summer and winter sun paths and prevailing winds",
            caption: "Sun path and seasonal wind checked against the ground-floor plan. Process sketch.",
          },
        ],
      },
      {
        kind: "text",
        title: "Plan and section",
        text: "On the ground floor the hall is divided into a resting area and the production space. The housing has a shared kitchen that opens to the living room and a piloti space, where tastings and small festivals can spill out. Upstairs the housing sleeps six, with balconies facing out. Public life stays on the ground and private rooms sit above, tied together by the piloti.",
      },
      {
        kind: "text",
        title: "Beyond one village",
        text: "The scheme is written as a model for other villages. Every village hall has a local product to build on, and the same housing can shelter people after floods as well as fires.",
      },
    ],
  },
];

export const worksIntro = "Spatial design proposals, and the web tools I build for architecture students.";
