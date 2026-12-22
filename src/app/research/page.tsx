import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Bio, Chips, Hello, Pubs, Rows, Section, Stats, Timeline, Title, ui } from "@/components/ui";
import { research } from "@/content/research";

export const metadata: Metadata = { title: "Research" };

export default function ResearchPage() {
  const { publications, projects, talks } = research;

  return (
    <>
      <Header active="research" />
      <main id="main" className={ui.wrap}>
        <section className={ui.pageHead}>
          <Hello>{research.eyebrow}</Hello>
          <Title>Research</Title>
          <Bio>{research.statement}</Bio>
          <Chips items={research.interests} />
        </section>

        <Stats
          items={[
            [publications.length, "Publications"],
            [projects.length, "Research projects"],
            [talks.length, "Talks"],
          ]}
        />

        <Section id="publications" title="Publications" count={publications.length}>
          <Pubs papers={publications} links />
        </Section>
        <Section id="projects" title="Projects" count={projects.length}>
          <Timeline entries={projects} />
        </Section>
        <Section id="talks" title="Talks" count={talks.length}>
          <Rows entries={talks} />
        </Section>
      </main>
      <Footer />
    </>
  );
}
