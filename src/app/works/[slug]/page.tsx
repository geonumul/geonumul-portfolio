import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Arrow, Hello, Media, Role, Tag, Title, ui } from "@/components/ui";
import { type Figure, projects } from "@/content/projects";
import styles from "./project.module.css";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/works/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  return { title: projects.find((project) => project.slug === slug)?.title };
}

function Cases({ items }: { items: [number: string, title: string, text: string][] }) {
  return (
    <div className={styles.cases}>
      {items.map(([number, title, text]) => (
        <section key={number} className={styles.case}>
          <div className={styles.caseHead}>
            <Tag>{number}</Tag>
            <h2 className={styles.caseTitle}>{title}</h2>
          </div>
          <p className={styles.caseText}>{text}</p>
        </section>
      ))}
    </div>
  );
}

function Figures({ items, label, ratio }: { items: Figure[]; label: string; ratio: string }) {
  return (
    <div className={styles.figures}>
      {items.map((item, i) => (
        <figure key={i}>
          <Media
            image={item.image}
            alt={item.caption}
            label={label}
            ratio={ratio}
            sizes={items.length > 1 ? "(min-width: 820px) 490px, 100vw" : "(min-width: 1040px) 984px, 100vw"}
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
          <Link href="/works" className={styles.back}>
            <Arrow to="left" />
            Works
          </Link>
          <Hello>
            {project.type}, {project.category}
          </Hello>
          <Title long>{project.title}</Title>
          <Role>{project.summary}</Role>
        </section>

        <dl className={styles.meta}>
          {meta.map(([label, value]) => (
            <div key={label} className={styles.metaItem}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>

        <div className={styles.story}>
          <Media
            image={project.cover}
            alt={project.title}
            label="Main image"
            ratio="16 / 9"
            sizes="(min-width: 1040px) 984px, 100vw"
          />
          <Cases
            items={[
              ["01", "Background", project.background],
              ["02", "Problem", project.problem],
            ]}
          />
          <Figures items={[project.figures.context]} label="Site, plan or diagram" ratio="16 / 9" />
          <Cases
            items={[
              ["03", "My role", project.myRole],
              ["04", "Approach", project.approach],
            ]}
          />
          <Figures items={project.figures.process} label="Process image" ratio="4 / 3" />
          <Cases items={[["05", "Result", project.result]]} />
          <Figures items={[project.figures.final]} label="Final image" ratio="16 / 9" />
          <Cases items={[["06", "Learnings", project.learnings]]} />
        </div>

        <Link href={`/works/${next.slug}`} className={styles.next}>
          <span>
            <small>Next project</small>
            <strong>{next.title}</strong>
          </span>
          <Arrow />
        </Link>
      </main>
      <Footer />
    </>
  );
}
