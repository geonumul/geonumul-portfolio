import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import {
  Anchors,
  Arrow,
  Chips,
  Display,
  EntryRows,
  Eyebrow,
  Giant,
  Row,
  Rows,
  Section,
  SmartLink,
  Stats,
  ui,
} from "@/components/ui";
import { research } from "@/content/research";

export const metadata: Metadata = { title: "Research" };

export default function ResearchPage() {
  const { publications, projects, talks } = research;

  return (
    <>
      <Header active="research" />
      <main id="main" className={ui.wrap}>
        <section className={ui.pageHead}>
          <Eyebrow>{research.eyebrow}</Eyebrow>
          <Giant size="long">Research</Giant>
          <Display>{research.statement}</Display>
          <Chips items={research.interests} />
        </section>

        <div className={ui.stack}>
          <Anchors
            items={[
              ["Publications", "publications"],
              ["Projects", "projects"],
              ["Talks", "talks"],
            ]}
          />
          <Stats
            items={[
              [publications.length, "Publications"],
              [projects.length, "Research projects"],
              [talks.length, "Talks"],
            ]}
          />
        </div>

        <Section id="publications" title="Publications" count={publications.length}>
          <Rows>
            {publications.map((paper, i) => (
              <Row
                key={i}
                when={paper.year}
                title={paper.title}
                end={
                  <span className={ui.rowEnd}>
                    {paper.links.map((link) => (
                      <SmartLink key={link.label} href={link.href} className={ui.tap}>
                        {link.label}
                        <Arrow to="out" />
                      </SmartLink>
                    ))}
                  </span>
                }
              >
                <span>{paper.authors}</span>
                <span className={ui.dim}>{paper.venue}</span>
              </Row>
            ))}
          </Rows>
        </Section>
        <Section id="projects" title="Projects" count={projects.length}>
          <EntryRows entries={projects} />
        </Section>
        <Section id="talks" title="Talks" count={talks.length} last>
          <EntryRows entries={talks} />
        </Section>
      </main>
      <Footer />
    </>
  );
}
