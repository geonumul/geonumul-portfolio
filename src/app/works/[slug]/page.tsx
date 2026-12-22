import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Arrow, Btn, Hello, Media, Role, Shot, Tag, Title, ui } from "@/components/ui";
import { type Block, projects } from "@/content/projects";
import styles from "./project.module.css";

type TextBlock = Extract<Block, { kind: "text" }>;
type FigureBlock = Extract<Block, { kind: "figures" }>;
type Group = { texts: TextBlock[]; start: number } | FigureBlock;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/works/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  return { title: project?.title, description: project?.summary };
}

function group(blocks: Block[]): Group[] {
  const groups: Group[] = [];
  let count = 0;
  for (const block of blocks) {
    if (block.kind === "figures") {
      groups.push(block);
      continue;
    }
    const last = groups[groups.length - 1];
    if (last && "texts" in last) last.texts.push(block);
    else groups.push({ texts: [block], start: count });
    count += 1;
  }
  return groups;
}

function Cases({ texts, start }: { texts: TextBlock[]; start: number }) {
  return (
    <div className={styles.cases}>
      {texts.map((block, i) => (
        <section key={block.title} className={styles.case}>
          <div className={styles.caseHead}>
            <Tag>{String(start + i + 1).padStart(2, "0")}</Tag>
            <h2 className={styles.caseTitle}>{block.title}</h2>
          </div>
          <p className={styles.caseText}>{block.text}</p>
        </section>
      ))}
    </div>
  );
}

function Figures({ items, ratio }: FigureBlock) {
  return (
    <div className={styles.figures}>
      {items.map((item) => (
        <Shot
          key={item.caption}
          image={item.image}
          alt={item.alt}
          caption={item.caption}
          ratio={ratio}
          sizes={items.length > 1 ? "(min-width: 820px) 490px, 100vw" : "(min-width: 1040px) 984px, 100vw"}
        />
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

  return (
    <>
      <Header active="works" />
      <main id="main" className={ui.wrap}>
        <section className={styles.head}>
          <Link href="/works" className={styles.back}>
            <Arrow to="left" />
            Works
          </Link>
          <Hello>{project.type}</Hello>
          <Title long>{project.title}</Title>
          <Role>{project.summary}</Role>
          {project.link && (
            <div className={ui.links}>
              <Btn href={project.link.href} main>
                {project.link.label}
              </Btn>
            </div>
          )}
        </section>

        <dl className={styles.meta}>
          {project.meta.map(([label, value]) => (
            <div key={label} className={styles.metaItem}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>

        <div className={styles.story}>
          <Media image={project.cover} alt={project.coverAlt} sizes="(min-width: 1040px) 984px, 100vw" preload />
          {group(project.blocks).map((item, i) =>
            "texts" in item ? <Cases key={i} texts={item.texts} start={item.start} /> : <Figures key={i} {...item} />,
          )}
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
