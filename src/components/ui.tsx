import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Project } from "@/content/projects";
import type { Entry, Publication } from "@/content/research";
import styles from "./ui.module.css";

export { styles as ui };

export const cx = (...names: (string | false | undefined)[]) => names.filter(Boolean).join(" ");

const ARROWS = {
  right: "M2.5 8h11M9.5 4l4 4-4 4",
  left: "M13.5 8h-11M6.5 4l-4 4 4 4",
  up: "M8 13.5v-11M4 6.5l4-4 4 4",
  out: "M4.5 11.5l7-7M6 4.5h5.5V10",
};

export function Arrow({ to = "right" }: { to?: keyof typeof ARROWS }) {
  return (
    <svg
      className={styles.arrow}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={ARROWS[to]} />
    </svg>
  );
}

const isExternal = (href: string) => /^https?:\/\//.test(href);

export function SmartLink({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  if (isExternal(href)) {
    return (
      <a href={href} className={className} target="_blank" rel="noreferrer">
        {children}
      </a>
    );
  }
  if (href.startsWith("#") || href.startsWith("mailto:")) {
    return (
      <a href={href} className={className}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

export function Hello({ children }: { children: ReactNode }) {
  return <p className={styles.hello}>{children}</p>;
}

export function Title({ children, gradient, long }: { children: string; gradient?: boolean; long?: boolean }) {
  const cut = gradient ? children.lastIndexOf(" ") + 1 : children.length;
  return (
    <h1 className={cx(styles.h1, long && styles.h1Long)}>
      {children.slice(0, cut)}
      {gradient && <span className={styles.gradient}>{children.slice(cut)}</span>}
    </h1>
  );
}

export function Role({ children }: { children: ReactNode }) {
  return <p className={styles.role}>{children}</p>;
}

export function Bio({ children }: { children: ReactNode }) {
  return <p className={styles.bio}>{children}</p>;
}

export function Chips({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cx(styles.chips, className)}>
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

export function Btn({ href, main, children }: { href: string; main?: boolean; children: ReactNode }) {
  return (
    <SmartLink href={href} className={cx(styles.btn, main && styles.main)}>
      {children}
      {isExternal(href) && <Arrow to="out" />}
    </SmartLink>
  );
}

export function Tag({ children, rose }: { children: ReactNode; rose?: boolean }) {
  return <span className={cx(styles.tag, rose && styles.tagRose)}>{children}</span>;
}

export function Stats({ items }: { items: [value: number, label: string][] }) {
  return (
    <div className={styles.stats}>
      {items.map(([value, label]) => (
        <div key={label} className={styles.stat}>
          <b>{value}</b>
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}

export function Section({
  id,
  title,
  lead,
  count,
  action,
  children,
}: {
  id: string;
  title: string;
  lead?: string;
  count?: number;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} className={styles.section}>
      <div className={styles.sectionHead}>
        <div>
          <h2 className={styles.h2}>
            {title}
            {count !== undefined && <span className={styles.count}>{count}</span>}
          </h2>
          {lead && <p className={styles.lead}>{lead}</p>}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}

export function Media({
  image,
  alt,
  ratio,
  sizes,
  className,
  preload,
  plain,
}: {
  image: StaticImageData;
  alt: string;
  ratio?: string;
  sizes: string;
  className?: string;
  preload?: boolean;
  plain?: boolean;
}) {
  return (
    <div className={cx(styles.media, className)} style={{ aspectRatio: ratio ?? `${image.width} / ${image.height}` }}>
      <Image src={image} alt={alt} fill sizes={sizes} placeholder={plain ? "empty" : "blur"} preload={preload} />
    </div>
  );
}

export function Shot({ image, alt, caption, ratio, sizes }: { image: StaticImageData; alt: string; caption: string; ratio?: string; sizes: string }) {
  return (
    <figure>
      <Media image={image} alt={alt} ratio={ratio} sizes={sizes} />
      <figcaption className={styles.caption}>{caption}</figcaption>
    </figure>
  );
}

export function WorkCard({ project, sizes, as: Heading = "h3" }: { project: Project; sizes: string; as?: "h2" | "h3" }) {
  return (
    <Link href={`/works/${project.slug}`} className={styles.work}>
      <div className={styles.thumb}>
        <Image src={project.thumb ?? project.cover} alt="" fill sizes={sizes} placeholder="blur" />
      </div>
      <div className={styles.workBody}>
        <div className={styles.meta}>
          <Tag rose>{project.category}</Tag>
          <span className={styles.yr}>{project.year}</span>
        </div>
        <Heading className={styles.cardTitle}>{project.title}</Heading>
        <p className={styles.cardText}>{project.summary}</p>
      </div>
    </Link>
  );
}

const ME = "Geon Ko";

function Authors({ names }: { names: string }) {
  const at = names.indexOf(ME);
  if (at === -1) return <>{names}</>;
  return (
    <>
      {names.slice(0, at)}
      <strong>{ME}</strong>
      {names.slice(at + ME.length)}
    </>
  );
}

export function Pubs({ papers }: { papers: Publication[] }) {
  return (
    <ul className={styles.pubs}>
      {papers.map((paper, i) => (
        <li key={i} className={styles.pub}>
          <div className={styles.meta}>
            <Tag>{paper.venue}</Tag>
            {paper.award && <Tag rose>{paper.award}</Tag>}
            <span className={styles.yr}>{paper.year}</span>
          </div>
          <h3 className={styles.cardTitle}>{paper.title}</h3>
          <p className={styles.cardText}>
            <Authors names={paper.authors} />
          </p>
          {paper.note && <p className={styles.pubNote}>{paper.note}</p>}
          {paper.links && paper.links.length > 0 && (
            <div className={styles.pubLinks}>
              {paper.links.map((link) => (
                <SmartLink key={link.label} href={link.href} className={styles.textLink}>
                  {link.label}
                  <Arrow to="out" />
                </SmartLink>
              ))}
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}

export function Timeline({ entries }: { entries: Entry[] }) {
  return (
    <div>
      {entries.map((entry, i) => (
        <article key={i} className={cx(styles.item, entry.logo && styles.itemLogo)}>
          {entry.logo && (
            <span className={styles.logo}>
              <Image src={entry.logo} alt="" sizes="58px" />
            </span>
          )}
          <p className={styles.when}>{entry.when}</p>
          <h3 className={styles.itemTitle}>{entry.title}</h3>
          <p className={styles.where}>{entry.where}</p>
          {entry.note && <p className={styles.desc}>{entry.note}</p>}
        </article>
      ))}
    </div>
  );
}

export function Rows({ entries }: { entries: Entry[] }) {
  return (
    <ul className={styles.rows}>
      {entries.map((entry, i) => (
        <li key={i}>
          <span className={styles.rowWhen}>{entry.when}</span>
          <div>
            <strong>{entry.title}</strong>
            <small>{entry.where}</small>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function Schools({ entries }: { entries: Entry[] }) {
  return (
    <div className={styles.edu}>
      {entries.map((entry, i) => (
        <article key={i} className={styles.school}>
          {entry.logo ? (
            <span className={cx(styles.crest, styles.crestLogo)}>
              <Image src={entry.logo} alt="" sizes="84px" />
            </span>
          ) : (
            <span className={styles.crest} aria-hidden="true" />
          )}
          <div>
            <p className={styles.when}>{entry.when}</p>
            <h3 className={styles.schoolTitle}>{entry.title}</h3>
            <p className={styles.deg}>{entry.where}</p>
            {entry.note && <p className={styles.schoolNote}>{entry.note}</p>}
          </div>
        </article>
      ))}
    </div>
  );
}
