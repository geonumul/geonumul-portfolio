import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Bio, Hello, Title, ui } from "@/components/ui";
import { WorksGrid } from "@/components/WorksGrid";
import { projects, worksIntro } from "@/content/projects";

export const metadata: Metadata = { title: "Works" };

export default function WorksPage() {
  const categories = [...new Set(projects.map((project) => project.category))];

  return (
    <>
      <Header active="works" />
      <main id="main" className={ui.wrap}>
        <section className={ui.pageHead}>
          <Hello>{projects.length} projects</Hello>
          <Title>Works</Title>
          <Bio>{worksIntro}</Bio>
        </section>
        <WorksGrid projects={projects} categories={categories} />
      </main>
      <Footer />
    </>
  );
}
