import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Eyebrow, Giant, ui } from "@/components/ui";
import { WorksGrid } from "@/components/WorksGrid";
import { projects, worksIntro } from "@/content/projects";
import styles from "./works.module.css";

export const metadata: Metadata = { title: "Works" };

export default function WorksPage() {
  const categories = [...new Set(projects.map((project) => project.category))];

  return (
    <>
      <Header active="works" />
      <main id="main" className={ui.wrap}>
        <section className={ui.pageHead}>
          <Eyebrow>{projects.length} projects</Eyebrow>
          <Giant>Works</Giant>
          <p className={styles.intro}>{worksIntro}</p>
        </section>
        <WorksGrid projects={projects} categories={categories} />
      </main>
      <Footer />
    </>
  );
}
