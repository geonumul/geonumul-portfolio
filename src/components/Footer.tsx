import { emailHref, site } from "@/content/site";
import { Arrow, SmartLink, ui } from "./ui";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer id="contact" className={ui.wrap}>
      <div className={styles.footer}>
        <span>© {site.name}</span>
        <div className={styles.links}>
          <a href={emailHref}>{site.email}</a>
          {site.links.map((link) => (
            <SmartLink key={link.label} href={link.href}>
              {link.label}
              <Arrow to="out" />
            </SmartLink>
          ))}
          <a href="#top">
            Back to top
            <Arrow to="up" />
          </a>
        </div>
      </div>
    </footer>
  );
}
