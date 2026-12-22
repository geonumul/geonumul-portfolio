import type { StaticImageData } from "next/image";
import talk from "@/assets/talk-kcc-2026.jpg";
import type { LinkItem } from "./site";

export type Publication = {
  year: string;
  venue: string;
  title: string;
  authors: string;
  award?: string;
  note?: string;
  links?: LinkItem[];
};

export type Entry = { when: string; title: string; where: string; note?: string };

export type Photo = { image: StaticImageData; alt: string; caption: string };

export const research = {
  eyebrow: "The Catholic University of Korea",
  statement:
    "I use machine learning to study how the construction industry works and where its technology is heading: explainable models for site safety, and patent data for forecasting which technologies will combine next.",
  interests: [
    "Explainable AI",
    "Construction safety",
    "Patent analysis",
    "Technology forecasting",
    "Graph neural networks",
  ],
  photo: {
    image: talk,
    alt: "Ko Geon presenting beside a projected title slide at the KCC 2026 XAI Workshop",
    caption: "Presenting at the KCC 2026 XAI Workshop, ICC Jeju, June 25, 2026.",
  } as Photo,
  publications: [
    {
      year: "2026",
      venue: "KCC 2026 XAI Workshop",
      title:
        "Explainable Artificial Intelligence (XAI)-Based Analysis for Predicting Construction Safety Accident Outcomes: Focusing on a Comparison of Regression and Machine Learning Models",
      authors: "Geon Ko, Suho Ahn, Hangjung Zo",
      award: "Outstanding Applied Research Award",
      note: "Oral presentation, ICC Jeju, hosted by the KAIST XAI Research Center. Paper in Korean. An extended English manuscript is under review at an SCI-indexed journal.",
    },
    {
      year: "2026",
      venue: "KIID Spring Conference",
      title:
        "Neuro-Adaptive AI Motion: A Vision Transformer-Based, Emotion-Responsive Workspace Plan for Solo Founders",
      authors: "Geon Ko, Kyungjun Park, Nayeon Kim",
      award: "Excellence Award",
      note: "Korean Institute of Interior Design, May 16, 2026. Paper in Korean.",
    },
    {
      year: "2026",
      venue: "Working paper",
      title:
        "Change Inside a Supplier-Dominated Sector: Incumbent Equipment Suppliers and the Anticipation of Technological Combinations in Construction Automation",
      authors: "Geon Ko, Suho Ahn",
      note: "A shorter version was presented at the KICEM Annual Conference 2026.",
    },
  ] as Publication[],
  projects: [
    {
      when: "Dec 2026 – Present",
      title: "Predicting technology convergence with dynamic graph neural networks",
      where: "Graduation thesis, advised by Prof. O-Joun Lee, Department of Artificial Intelligence",
      note: "A general model that predicts which patent classification codes will combine next. It learns from co-classification graphs built on USPTO PatentsView data, with patent text embeddings as node features.",
    },
    {
      when: "2026",
      title: "Technology supply and convergence in construction automation",
      where: "With Suho Ahn, KAIST School of Business and Technology Management; Modulabs Review is all you need LAB",
      note: "Construction buys most of its technology from equipment suppliers. Using 4,200 USPTO applications filed from 2013 to 2022, we track how the mix of incoming technology shifted, whether incumbents or new entrants drove the change, and whether a supplier's next field can be predicted.",
    },
    {
      when: "2026",
      title: "Explainable AI for construction-site accidents",
      where: "With Suho Ahn and Prof. Hangjung Zo, KAIST School of Business and Technology Management",
      note: "Random forest, XGBoost and LightGBM against a logistic regression baseline on 1,375 construction workplaces from the 10th Occupational Safety and Health Survey, interpreted with SHAP and read through the Swiss cheese model. Housekeeping came out as a protective factor.",
    },
  ] as Entry[],
  talks: [
    {
      when: "Nov 2026",
      title: "A Study on the Supply Structure and Compositional Change of Construction Automation Technology",
      where: "KICEM Annual Conference 2026, Yeosu. Oral presentation",
    },
    {
      when: "Jun 2026",
      title: "Explainable AI (XAI)-Based Analysis for Predicting Construction Safety Accident Outcomes",
      where: "KCC 2026 XAI Workshop, ICC Jeju. Oral presentation",
    },
    {
      when: "May 2026",
      title: "Neuro-Adaptive AI Motion",
      where: "KIID Spring Conference 2026",
    },
  ] as Entry[],
};
