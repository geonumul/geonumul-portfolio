import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Project } from "@/content/projects";
import type { Entry } from "@/content/research";
import styles from "./ui.module.css";

export { styles as ui };

export const cx = (...names: (string | false | undefined)[]) => names.filter(Boolean).join(" ");

export const ordinal = (index: number) => `(${String(index + 1).padStart(2, "0")})`;

const ARROWS = {
  right: "M2.5 8h11M9.5 4l4 4-4 4",
  left: "M13.5 8h-11M6.5 4l-4 4 4 4",
  up: "M8 13.5v-11M4 6.5l4-4 4 4",
  out: "M4.5 11.5l7-7M6 4.5h5.5V10",
};

type ArrowTo = keyof typeof ARROWS;

export function Arrow({ to = "right" }: { to?: ArrowTo }) {
  return (
    <svg
      className={styles.arrow}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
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

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className={cx(styles.label, styles.eyebrow)}>{children}</p>;
}

export function Giant({ children, size }: { children: ReactNode; size?: "home" | "long" }) {
  return (
    <h1 className={cx(styles.giant, size === "home" && styles.giantHome, size === "long" && styles.giantLong)}>
      {children}
    </h1>
  );
}

export function Display({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cx(styles.display, className)}>{children}</p>;
}

export function Lead({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cx(styles.lead, className)}>{children}</p>;
}

export function H2({ children, small, className }: { children: ReactNode; small?: boolean; className?: string }) {
  return <h2 className={cx(styles.h2, small && styles.h2Small, className)}>{children}</h2>;
}

export function Chips({ items, onSurface }: { items: string[]; onSurface?: boolean }) {
  return (
    <ul className={cx(styles.chips, onSurface && styles.onSurface)}>
      {items.map((item, i) => (
        <li key={i} className={styles.chip}>
          {item}
        </li>
      ))}
    </ul>
  );
}

export function Button({ href, primary, children }: { href: string; primary?: boolean; children: ReactNode }) {
  return (
    <SmartLink href={href} className={cx(styles.button, primary && styles.primary)}>
      {children}
      {isExternal(href) && <Arrow to="out" />}
    </SmartLink>
  );
}

export function Pill({ href, children, arrow = "right", back }: { href: string; children: ReactNode; arrow?: ArrowTo; back?: boolean }) {
  return (
    <SmartLink href={href} className={cx(styles.pill, styles.label)}>
      {back && <Arrow to="left" />}
      {children}
      {!back && <Arrow to={arrow} />}
    </SmartLink>
  );
}

export function Panel({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cx(styles.panel, className)}>{children}</div>;
}

export function Media({ image, alt = "", label, ratio, sizes }: { image?: StaticImageData; alt?: string; label: string; ratio: string; sizes: string }) {
  if (!image) {
    return (
      <div className={styles.slot} style={{ aspectRatio: ratio }}>
        {label}
      </div>
    );
  }
  return (
    <div className={styles.media} style={{ aspectRatio: ratio }}>
      <Image src={image} alt={alt} fill sizes={sizes} placeholder="blur" />
    </div>
  );
}

export function WorkCard({ project, index, ratio = "4 / 3", sizes, as: Title = "h3" }: { project: Project; index: number; ratio?: string; sizes: string; as?: "h2" | "h3" }) {
  return (
    <Link href={`/works/${project.slug}`} className={styles.card}>
      <div className={cx(styles.cardMedia, project.cover && styles.cardFilled)} style={{ aspectRatio: ratio }}>
        {project.cover ? (
          <>
            <Image src={project.cover} alt="" fill sizes={sizes} placeholder="blur" />
            <span className={styles.cardShade} />
          </>
        ) : (
          <span className={styles.cardSlot}>Project image</span>
        )}
        <Title className={styles.cardTitle}>{project.title}</Title>
      </div>
      <div className={styles.cardCaption}>
        <span>
          {project.role}, {project.year}
        </span>
        <span>{ordinal(index)}</span>
      </div>
    </Link>
  );
}

export function Rows({ children }: { children: ReactNode }) {
  return <div className={styles.rows}>{children}</div>;
}

export function Row({ when, title, children, end, href }: { when: string; title: string; children?: ReactNode; end?: ReactNode; href?: string }) {
  const body = (
    <>
      <span className={styles.when}>{when}</span>
      <span className={styles.rowMain}>
        <span className={styles.rowTitle}>{title}</span>
        {children}
      </span>
      {end}
    </>
  );
  if (href) {
    return (
      <Link href={href} className={styles.row}>
        {body}
      </Link>
    );
  }
  return <div className={styles.row}>{body}</div>;
}

export function EntryRows({ entries }: { entries: Entry[] }) {
  return (
    <Rows>
      {entries.map((entry, i) => (
        <Row key={i} when={entry.when} title={entry.title}>
          <span className={styles.dim}>{entry.detail}</span>
        </Row>
      ))}
    </Rows>
  );
}

export function Section({ id, title, count, last, children }: { id: string; title: string; count?: number; last?: boolean; children: ReactNode }) {
  return (
    <section id={id} className={cx(styles.section, last && styles.sectionLast)}>
      <div className={styles.sectionHead}>
        <span className={styles.bar} />
        <div className={styles.titleRow}>
          <H2>{title}</H2>
          {count !== undefined && <span className={styles.count}>{count}</span>}
        </div>
      </div>
      <Panel>{children}</Panel>
    </section>
  );
}

export function Anchors({ items }: { items: [label: string, id: string][] }) {
  return (
    <nav aria-label="Sections" className={cx(styles.anchors, styles.label)}>
      {items.map(([label, id]) => (
        <a key={id} href={`#${id}`} className={styles.tap}>
          {label}
        </a>
      ))}
    </nav>
  );
}

export function Stats({ items }: { items: [value: number, label: string][] }) {
  return (
    <div className={styles.stats}>
      {items.map(([value, label]) => (
        <div key={label} className={styles.stat}>
          <span className={styles.statValue}>{value}</span>
          <span className={styles.statLabel}>{label}</span>
        </div>
      ))}
    </div>
  );
}

export function BigHead({ labels, title, link, href }: { labels: [string, string]; title: string; link: string; href: string }) {
  return (
    <div className={styles.bigHead}>
      <div className={cx(styles.ruled, styles.label)}>
        {labels.map((label) => (
          <span key={label}>{label}</span>
        ))}
      </div>
      <div className={styles.bigRow}>
        <h2 className={styles.huge}>{title}</h2>
        <Pill href={href}>{link}</Pill>
      </div>
    </div>
  );
}
