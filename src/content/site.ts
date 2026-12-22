import portrait from "@/assets/portrait.webp";

export type LinkItem = { label: string; href: string };

export const site = {
  name: "Ko Geon",
  brand: "Geon Ko Works",
  title: "Spatial Design, AI Research | Geon Ko Works",
  description:
    "Portfolio of Ko Geon: spatial design projects, and research on explainable AI and patent-based technology forecasting for construction.",
  role: "Spatial design and AI research",
  statement: "I design spaces and study the technology that builds them.",
  intro:
    "Undergraduate at The Catholic University of Korea, double majoring in Spatial Design & Consumer Studies and Artificial Intelligence, and AI researcher at Quorate. My research applies explainable machine learning and patent analysis to construction safety and automation. My design work runs from campus spaces to web tools for architecture students.",
  keywords: ["Explainable AI", "Patent analysis", "Technology forecasting", "Spatial design"],
  portrait,
  email: "8268go@naver.com",
  links: [
    { label: "GitHub", href: "https://github.com/geonumul" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/kogeon1119" },
    { label: "Instagram", href: "https://www.instagram.com/ko._.geon1119/" },
  ] as LinkItem[],
};

export const emailHref = `mailto:${site.email}`;
