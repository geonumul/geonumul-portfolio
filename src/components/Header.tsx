import Link from "next/link";
import { site } from "@/content/site";
import { cx, ui } from "./ui";
import styles from "./Header.module.css";

const NAV = [
  { key: "works", label: "Works", href: "/works" },
  { key: "research", label: "Research", href: "/research" },
  { key: "about", label: "About", href: "/about" },
] as const;

export type Section = (typeof NAV)[number]["key"];

export function Header({ active }: { active?: Section }) {
  return (
    <header className={styles.header}>
      <div className={ui.wrap}>
        <div className={styles.bar}>
          <Link href="/" className={cx(ui.tap, styles.brand)}>
            {site.name}
          </Link>
          <nav aria-label="Primary" className={cx(ui.label, styles.nav)}>
            {NAV.map(({ key, label, href }) => (
              <Link
                key={key}
                href={href}
                aria-current={key === active ? "page" : undefined}
                className={cx(ui.tap, styles.link, key === active && styles.active)}
              >
                {label}
              </Link>
            ))}
            <a href="#contact" className={cx(ui.tap, styles.link, styles.extra)}>
              Contact
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
