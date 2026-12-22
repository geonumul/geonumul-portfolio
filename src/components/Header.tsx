import Link from "next/link";
import { site } from "@/content/site";
import { cx } from "./ui";
import styles from "./Header.module.css";

const NAV = [
  { key: "works", label: "Works", href: "/works" },
  { key: "research", label: "Research", href: "/research" },
  { key: "about", label: "About", href: "/about" },
] as const;

export type Section = (typeof NAV)[number]["key"];

export function Header({ active }: { active?: Section }) {
  return (
    <header className={styles.nav}>
      <div className={styles.inner}>
        <Link href="/" aria-label={site.name} className={styles.brand}>
          <svg className={styles.mark} viewBox="6 4 20.4 24" fill="currentColor" aria-hidden="true">
            <path d="M6 4h6v24H6zM14 8.79v8.53L24.89 4h-6.98zM26.37 28 14 13.68v8.26L19.23 28z" />
          </svg>
          <span className={styles.name}>{site.name}</span>
        </Link>
        <nav aria-label="Primary" className={styles.links}>
          {NAV.map(({ key, label, href }) => (
            <Link
              key={key}
              href={href}
              aria-current={key === active ? "page" : undefined}
              className={cx(styles.link, key === active && styles.on)}
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
      <span className={styles.progress} aria-hidden="true" />
    </header>
  );
}
