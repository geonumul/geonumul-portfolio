import { emailHref, site } from "@/content/site";
import { Arrow, SmartLink, ui } from "./ui";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer id="contact" className={ui.wrap}>
      <div className={styles.footer}>
        <span>© {site.name}</span>
        <div className={styles.links}>
          {emailHref.startsWith("mailto:") ? <a href={emailHref}>{site.email}</a> : <span>{site.email}</span>}
          {site.links.map((link, i) =>
            link.href.startsWith("#") ? (
              <span key={i}>{link.label}</span>
            ) : (
              <SmartLink key={i} href={link.href}>
                {link.label}
                <Arrow to="out" />
              </SmartLink>
            ),
          )}
          <a href="#top">
            Back to top
            <Arrow to="up" />
          </a>
        </div>
      </div>
    </footer>
  );
}
