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
        <Link href="/" className={styles.brand}>
          {site.name}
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
