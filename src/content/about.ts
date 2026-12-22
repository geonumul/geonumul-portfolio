import cuk from "@/assets/logo-cuk.png";
import quorate from "@/assets/logo-quorate.png";
import type { Entry } from "./research";

export const about = {
  eyebrow: "Ko Geon (고건)",
  bio: "I am an undergraduate at The Catholic University of Korea with two majors, Spatial Design & Consumer Studies and Artificial Intelligence, and I work as an AI researcher at Quorate. Spatial design is my first major and artificial intelligence my second, and my research sits where the two meet: explainable AI for construction safety, and patent-based forecasting of construction technology.",
  experience: [
    {
      when: "Jul 2026 – Present",
      title: "AI Researcher",
      where: "Quorate, hybrid",
      note: "Building drawing automation for GMP (pharmaceutical manufacturing) plants.",
      logo: quorate,
    },
    {
      when: "Sep 2025 – Dec 2025",
      title: "Undergraduate Teaching Assistant",
      where: "The Catholic University of Korea",
      note: "Supported lab sessions and assignments in major courses.",
      logo: cuk,
    },
    {
      when: "Jul 2022 – Jan 2024",
      title: "Military service",
      where: "Republic of Korea Army, Capital Mechanized Infantry Division",
    },
  ] as Entry[],
  education: [
    {
      when: "Mar 2021 – Feb 2028 (expected)",
      title: "The Catholic University of Korea",
      where: "Double major in Spatial Design & Consumer Studies and Artificial Intelligence",
      note: "GPA 4.1 / 4.5",
      logo: cuk,
    },
  ] as Entry[],
  awards: [
    {
      when: "Sep 2026",
      title: "Top Excellence Award, 5th CUK Innovation Idea Competition",
      where: "The Catholic University of Korea",
    },
    {
      when: "Jun 2026",
      title: "Outstanding Applied Research Award, KCC 2026 XAI Workshop",
      where: "KAIST XAI Research Center",
    },
    {
      when: "May 2026",
      title: "Excellence Award, KIID Spring Conference",
      where: "Korean Institute of Interior Design",
    },
    {
      when: "Dec 2025",
      title: "Excellence Award, CCM Supporters, sports center safety monitoring team",
      where: "Bucheon City Urban Corporation",
    },
    {
      when: "2025",
      title: "Academic Excellence Scholarship, two semesters",
      where: "The Catholic University of Korea",
    },
  ] as Entry[],
  activities: [
    {
      when: "2026 – 2027",
      title: "Student press corps, 6th cohort",
      where: "Korean Institute of Architects",
    },
    {
      when: "Dec 2025 – Jun 2026",
      title: "AIFFEL AI research bootcamp, 16th cohort, and Review is all you need LAB",
      where: "Modulabs",
    },
    {
      when: "2025",
      title: "President, TOOLBOX architecture software study group",
      where: "The Catholic University of Korea",
    },
    {
      when: "2025",
      title: "LIKELION University, 13th cohort",
      where: "LIKELION",
    },
    {
      when: "Sep 2025",
      title: "ADD+ digital design workshop",
      where: "Hongik University",
    },
    {
      when: "Aug 2025",
      title: "UK AA School Computational Design Preview workshop",
      where: "Beyond Chapter",
    },
    {
      when: "2021 – 2026",
      title: "Student council and NAMUH spatial design society",
      where: "Department of Spatial Design & Consumer Studies",
    },
  ] as Entry[],
  skills: [
    { group: "Modeling and BIM", items: ["Rhino", "Grasshopper", "SketchUp", "Revit"] },
    { group: "Rendering", items: ["D5 Render", "Enscape", "V-Ray"] },
    { group: "Graphics", items: ["Photoshop", "Illustrator", "InDesign", "Figma"] },
    { group: "Data and ML", items: ["Python", "PyTorch", "pandas", "NumPy"] },
    { group: "Web", items: ["TypeScript", "React", "Next.js"] },
  ],
};
