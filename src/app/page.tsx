import { Footer, Social } from "@/components/Footer";
import { Header } from "@/components/Header";
import {
  Arrow,
  BigHead,
  Button,
  Display,
  Eyebrow,
  Giant,
  Media,
  Panel,
  Pill,
  Row,
  Rows,
  SmartLink,
  Stats,
  WorkCard,
  cx,
  ui,
} from "@/components/ui";
import { about } from "@/content/about";
import { projects } from "@/content/projects";
import { research } from "@/content/research";
import { site } from "@/content/site";
import styles from "./page.module.css";

export default function HomePage() {
  const [featured, ...more] = projects.slice(0, 3);
  const papers = research.publications.slice(0, 3);

  return (
    <>
      <Header />
      <main id="main">
        <section className={cx(ui.wrap, styles.hero)}>
          <div className={styles.heroText}>
            <div className={styles.heroTitle}>
              <Eyebrow>{site.role}</Eyebrow>
              <Giant size="home">{site.name}</Giant>
            </div>
            <Display className={styles.statement}>{site.statement}</Display>
            <p className={styles.intro}>{site.intro}</p>
            <div className={cx(ui.buttons, styles.heroButtons)}>
              <Button href="/works" primary>
                View works
              </Button>
              <Button href="/research">Read research</Button>
            </div>
          </div>
          <div className={styles.heroMedia}>
            <Media label="Portrait or key image" ratio="4 / 5" sizes="(min-width: 480px) 400px, 100vw" />
          </div>
        </section>

        <div className={styles.strip}>
          <ul className={styles.stripInner}>
            {site.keywords.map((keyword, i) => (
              <li key={i}>{keyword}</li>
            ))}
          </ul>
        </div>

        <div className={cx(ui.wrap, styles.stats)}>
          <Stats
            items={[
              [projects.length, "Projects"],
              [research.publications.length, "Publications"],
              [about.awards.length, "Awards"],
            ]}
          />
        </div>

        <section className={cx(ui.wrap, styles.block)}>
          <BigHead
            labels={["Portfolio", `${projects.length} projects`]}
            title="Featured works"
            link="All works"
            href="/works"
          />
          <WorkCard project={featured} index={0} ratio="21 / 9" sizes="(min-width: 1320px) 1240px, 100vw" />
          <div className={styles.stagger}>
            {more.map((project, i) => (
              <WorkCard key={project.slug} project={project} index={i + 1} sizes="(min-width: 960px) 50vw, 100vw" />
            ))}
          </div>
        </section>

        <section className={cx(ui.wrap, styles.about)}>
          <Eyebrow>About</Eyebrow>
          <p className={styles.bigText}>{about.summary}</p>
          <div className={styles.strengths}>
            {about.strengths.map((strength, i) => (
              <div key={i} className={styles.strength}>
                <h3 className={styles.strengthTitle}>{strength.title}</h3>
                <p className={styles.strengthText}>{strength.detail}</p>
              </div>
            ))}
          </div>
          <div>
            <Pill href="/about">More about me</Pill>
          </div>
        </section>

        <section className={cx(ui.wrap, styles.block)}>
          <BigHead
            labels={["Publications", `${research.publications.length} papers`]}
            title="Research"
            link="All research"
            href="/research"
          />
          <Panel>
            <Rows>
              {papers.map((paper, i) => (
                <Row
                  key={i}
                  when={paper.year}
                  title={paper.title}
                  href="/research"
                  end={
                    <span className={ui.rowEnd}>
                      <Arrow />
                    </span>
                  }
                >
                  <span>{paper.authors}</span>
                  <span className={ui.dim}>{paper.venue}</span>
                </Row>
              ))}
            </Rows>
          </Panel>
        </section>

        <section id="contact" className={cx(ui.wrap, styles.contact)}>
          <Eyebrow>Contact</Eyebrow>
          <SmartLink href={site.email.href} className={cx(ui.tap, styles.email)}>
            {site.email.label}
          </SmartLink>
          <Social />
        </section>
      </main>
      <Footer contact={false} />
    </>
  );
}
