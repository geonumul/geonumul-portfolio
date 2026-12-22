import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Project } from "@/content/projects";
import type { Entry } from "@/content/research";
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

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cx(styles.label, styles.eyebrow, className)}>{children}</p>;
}

export function Giant({ children, size }: { children: ReactNode; size?: "home" | "long" }) {
  return (
    <h1 className={cx(styles.giant, size === "home" && styles.giantHome, size === "long" && styles.giantLong)}>
      {children}
    </h1>
  );
}

export function Lead({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cx(styles.lead, className)}>{children}</p>;
}

export function H2({ children, small, className }: { children: ReactNode; small?: boolean; className?: string }) {
  return <h2 className={cx(styles.h2, small && styles.h2Small, className)}>{children}</h2>;
}

export function Chips({ items }: { items: string[] }) {
  return (
    <ul className={styles.chips}>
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

export function LabelLink({ href, children, arrow = "right", back }: { href: string; children: ReactNode; arrow?: keyof typeof ARROWS; back?: boolean }) {
  return (
    <SmartLink href={href} className={cx(styles.tap, styles.label, styles.muted)}>
      {back && <Arrow to="left" />}
      {children}
      {!back && <Arrow to={arrow} />}
    </SmartLink>
  );
}

export function SectionHead({ title, link, href }: { title: string; link: string; href: string }) {
  return (
    <div className={styles.sectionHead}>
      <H2>{title}</H2>
      <LabelLink href={href}>{link}</LabelLink>
    </div>
  );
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

export function ProjectTile({ project, label = "Project image", ratio = "4 / 3", sizes, detailed }: { project: Project; label?: string; ratio?: string; sizes: string; detailed?: boolean }) {
  const Title = detailed ? "h2" : "h3";
  return (
    <Link href={`/works/${project.slug}`} className={styles.tile}>
      <Media image={project.cover} label={label} ratio={ratio} sizes={sizes} />
      <div className={styles.tileInfo}>
        <div className={styles.tileRow}>
          <Title className={cx(styles.tileTitle, detailed && styles.tileTitleSmall)}>{project.title}</Title>
          <span className={styles.meta}>{detailed ? project.year : `${project.year} · ${project.role}`}</span>
        </div>
        {detailed && (
          <span className={styles.tileSub}>
            {project.role} · {project.type}
          </span>
        )}
      </div>
    </Link>
  );
}

export function Rows({ children, ruled }: { children: ReactNode; ruled?: boolean }) {
  return <div className={cx(styles.rows, ruled && styles.ruled)}>{children}</div>;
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
          <span className={styles.muted}>{entry.detail}</span>
        </Row>
      ))}
    </Rows>
  );
}

export function CvSection({ id, title, last, children }: { id: string; title: string; last?: boolean; children: ReactNode }) {
  return (
    <section id={id} className={cx(styles.cv, last && styles.cvLast)}>
      <H2 small className={styles.cvTitle}>
        {title}
      </H2>
      <div className={styles.cvBody}>{children}</div>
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
