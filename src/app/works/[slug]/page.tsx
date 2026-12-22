import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Arrow, Display, Eyebrow, H2, Media, Panel, Pill, cx, ui } from "@/components/ui";
import { type Figure, projects } from "@/content/projects";
import styles from "./project.module.css";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/works/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  return { title: projects.find((project) => project.slug === slug)?.title };
}

function Case({ number, title, children }: { number: string; title: string; children: string }) {
  return (
    <section className={styles.case}>
      <div className={styles.caseHead}>
        <span className={cx(ui.label, styles.number)}>{number}</span>
        <H2 small>{title}</H2>
      </div>
      <p className={styles.caseText}>{children}</p>
    </section>
  );
}

function Figures({ items, label, ratio }: { items: Figure[]; label: string; ratio: string }) {
  return (
    <div className={styles.figures}>
      {items.map((item, i) => (
        <figure key={i} className={styles.figure}>
          <Media
            image={item.image}
            alt={item.caption}
            label={label}
            ratio={ratio}
            sizes={items.length > 1 ? "(min-width: 960px) 50vw, 100vw" : "(min-width: 1320px) 1240px, 100vw"}
          />
          <figcaption className={styles.caption}>{item.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}

export default async function ProjectPage({ params }: PageProps<"/works/[slug]">) {
  const { slug } = await params;
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const meta = [
    ["Year", project.year],
    ["Role", project.role],
    ["Location", project.location],
    ["Tools", project.tools],
  ];

  return (
    <>
      <Header active="works" />
      <main id="main" className={ui.wrap}>
        <section className={styles.head}>
          <div>
            <Pill href="/works" back>
              Works
            </Pill>
          </div>
          <div className={styles.titleBlock}>
            <Eyebrow>
              {project.type}, {project.year}
            </Eyebrow>
            <h1 className={styles.title}>{project.title}</h1>
            <Display>{project.summary}</Display>
          </div>
        </section>

        <dl className={styles.meta}>
          {meta.map(([label, value]) => (
            <div key={label} className={styles.metaItem}>
              <dt className={cx(ui.label, styles.metaLabel)}>{label}</dt>
              <dd className={styles.metaValue}>{value}</dd>
            </div>
          ))}
        </dl>

        <div className={styles.cover}>
          <Media
            image={project.cover}
            alt={project.title}
            label="Main image"
            ratio="16 / 9"
            sizes="(min-width: 1320px) 1240px, 100vw"
          />
        </div>

        <div className={styles.story}>
          <Panel className={styles.sheet}>
            <Case number="01" title="Background">
              {project.background}
            </Case>
            <Case number="02" title="Problem">
              {project.problem}
            </Case>
          </Panel>
          <Figures items={[project.figures.context]} label="Site, plan or diagram" ratio="16 / 9" />
          <Panel className={styles.sheet}>
            <Case number="03" title="My role">
              {project.myRole}
            </Case>
            <Case number="04" title="Approach">
              {project.approach}
            </Case>
          </Panel>
          <Figures items={project.figures.process} label="Process image" ratio="4 / 3" />
          <Panel className={styles.sheet}>
            <Case number="05" title="Result">
              {project.result}
            </Case>
          </Panel>
          <Figures items={[project.figures.final]} label="Final image" ratio="16 / 9" />
          <Panel className={styles.sheet}>
            <Case number="06" title="Learnings">
              {project.learnings}
            </Case>
          </Panel>
        </div>

        <Link href={`/works/${next.slug}`} className={styles.next}>
          <span className={ui.label}>Next project</span>
          <span className={styles.nextTitle}>
            {next.title}
            <Arrow />
          </span>
        </Link>
      </main>
      <Footer />
    </>
  );
}
