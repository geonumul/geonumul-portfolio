import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Bio, Chips, Hello, Pubs, Rows, Section, Shot, Stats, Timeline, Title, ui } from "@/components/ui";
import { research } from "@/content/research";
import styles from "./research.module.css";

export const metadata: Metadata = { title: "Research" };

export default function ResearchPage() {
  const { publications, projects, talks, photo } = research;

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

        <div className={styles.photo}>
          <Shot image={photo.image} alt={photo.alt} caption={photo.caption} sizes="(min-width: 1040px) 984px, 100vw" />
        </div>

        <Stats
          items={[
            [publications.length, "Papers"],
            [projects.length, "Research projects"],
            [talks.length, "Talks"],
          ]}
        />

        <Section id="publications" title="Papers" count={publications.length}>
          <Pubs papers={publications} />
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
