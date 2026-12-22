import { site } from "@/content/site";
import { Arrow, Eyebrow, SmartLink, cx, ui } from "./ui";
import styles from "./Footer.module.css";

export function Social() {
  return (
    <div className={cx(ui.label, ui.muted, styles.social)}>
      {site.links.map((link, i) => (
        <SmartLink key={i} href={link.href} className={ui.tap}>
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
      <footer className={styles.footer}>
        <div className={cx(ui.wrap, styles.slim)}>
          <Bar />
        </div>
      </footer>
    );
  }
  return (
    <footer id="contact" className={styles.footer}>
      <div className={cx(ui.wrap, styles.inner)}>
        <div className={styles.top}>
          <div className={styles.contact}>
            <Eyebrow>Contact</Eyebrow>
            <SmartLink href={site.email.href} className={cx(ui.tap, styles.email)}>
              {site.email.label}
            </SmartLink>
          </div>
          <Social />
        </div>
        <div className={styles.ruled}>
          <Bar />
        </div>
      </div>
    </footer>
  );
}
