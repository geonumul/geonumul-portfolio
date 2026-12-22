import { Footer, Social } from "@/components/Footer";
import { Header } from "@/components/Header";
import {
  Arrow,
  Button,
  Chips,
  Eyebrow,
  Giant,
  H2,
  LabelLink,
  Lead,
  Media,
  ProjectTile,
  Row,
  Rows,
  SectionHead,
  SmartLink,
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

  return (
    <>
      <Header />
      <main id="main" className={ui.wrap}>
        <section className={styles.hero}>
          <div className={styles.heroText}>
            <div className={styles.heroTitle}>
              <Eyebrow>{site.role}</Eyebrow>
              <Giant size="home">{site.name}</Giant>
            </div>
            <p className={styles.statement}>{site.statement}</p>
            <p className={styles.intro}>{site.intro}</p>
            <Chips items={site.keywords} />
            <div className={cx(ui.buttons, styles.heroButtons)}>
              <Button href="/works" primary>
                View works
              </Button>
              <Button href="/research">Research</Button>
            </div>
          </div>
          <div className={styles.heroMedia}>
            <Media label="Portrait or key image" ratio="4 / 5" sizes="(min-width: 480px) 400px, 100vw" />
          </div>
        </section>

        <section className={styles.section}>
          <SectionHead title="Selected works" link="All works" href="/works" />
          <ProjectTile
            project={featured}
            label="Featured project image"
            ratio="21 / 9"
            sizes="(min-width: 1320px) 1240px, 100vw"
          />
          <div className={styles.pair}>
            {more.map((project) => (
              <ProjectTile key={project.slug} project={project} sizes="(min-width: 960px) 50vw, 100vw" />
            ))}
          </div>
        </section>

        <section className={styles.about}>
          <H2 className={styles.aboutTitle}>About</H2>
          <div className={styles.aboutBody}>
            <Lead>{about.summary}</Lead>
            <div className={styles.strengths}>
              {about.strengths.map((strength, i) => (
                <div key={i} className={styles.strength}>
                  <span className={styles.number}>0{i + 1}</span>
                  <h3 className={styles.strengthTitle}>{strength.title}</h3>
                  <p className={ui.muted}>{strength.detail}</p>
                </div>
              ))}
            </div>
            <div className={styles.more}>
              <LabelLink href="/about">More about me</LabelLink>
            </div>
          </div>
        </section>

        <section className={cx(styles.section, styles.tight)}>
          <SectionHead title="Selected research" link="All research" href="/research" />
          <Rows ruled>
            {research.publications.slice(0, 3).map((paper, i) => (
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
                <span className={ui.muted}>
                  {paper.venue} · {paper.authors}
                </span>
              </Row>
            ))}
          </Rows>
        </section>

        <section id="contact" className={styles.contact}>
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
