import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import {
  Anchors,
  Arrow,
  Chips,
  CvSection,
  EntryRows,
  Eyebrow,
  Giant,
  Lead,
  Row,
  Rows,
  SmartLink,
  ui,
} from "@/components/ui";
import { research } from "@/content/research";

export const metadata: Metadata = { title: "Research" };

export default function ResearchPage() {
  return (
    <>
      <Header active="research" />
      <main id="main" className={ui.wrap}>
        <section className={ui.pageHead}>
          <Eyebrow>{research.eyebrow}</Eyebrow>
          <Giant size="long">Research</Giant>
          <Lead className={ui.leadGap}>{research.statement}</Lead>
          <Chips items={research.interests} />
        </section>

        <Anchors
          items={[
            ["Publications", "publications"],
            ["Projects", "projects"],
            ["Talks", "talks"],
          ]}
        />

        <CvSection id="publications" title="Publications">
          <Rows>
            {research.publications.map((paper, i) => (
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
                <span className={ui.muted}>{paper.authors}</span>
                <span className={ui.meta}>{paper.venue}</span>
              </Row>
            ))}
          </Rows>
        </CvSection>
        <CvSection id="projects" title="Projects">
          <EntryRows entries={research.projects} />
        </CvSection>
        <CvSection id="talks" title="Talks" last>
          <EntryRows entries={research.talks} />
        </CvSection>
      </main>
      <Footer />
    </>
  );
}
