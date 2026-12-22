import { site } from "@/content/site";
import { Arrow, Eyebrow, SmartLink, cx, ui } from "./ui";
import styles from "./Footer.module.css";

export function Social() {
  return (
    <div className={styles.social}>
      {site.links.map((link, i) => (
        <SmartLink key={i} href={link.href} className={cx(ui.pill, ui.label)}>
          {link.label}
          <Arrow to="out" />
        </SmartLink>
      ))}
    </div>
  );
}

function Bar() {
  return (
    <div className={styles.bar}>
      <span>© {site.name}</span>
      <a href="#top" className={ui.tap}>
        Back to top
        <Arrow to="up" />
      </a>
    </div>
  );
}

export function Footer({ contact = true }: { contact?: boolean }) {
  if (!contact) {
    return (
      <footer className={ui.wrap}>
        <Bar />
      </footer>
    );
  }
  return (
    <footer id="contact" className={cx(ui.wrap, styles.footer)}>
      <div className={styles.contact}>
        <Eyebrow>Contact</Eyebrow>
        <SmartLink href={site.email.href} className={cx(ui.tap, styles.email)}>
          {site.email.label}
        </SmartLink>
        <Social />
      </div>
      <Bar />
    </footer>
  );
}
