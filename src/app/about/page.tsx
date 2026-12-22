import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Anchors, Button, Chips, CvSection, EntryRows, Eyebrow, Giant, Lead, Media, cx, ui } from "@/components/ui";
import { about } from "@/content/about";
import { site } from "@/content/site";
import styles from "./about.module.css";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
      <Header active="about" />
      <main id="main" className={ui.wrap}>
        <section className={styles.hero}>
          <div className={styles.heroText}>
            <Eyebrow>{about.eyebrow}</Eyebrow>
            <Giant>About</Giant>
            <Lead className={ui.leadGap}>{about.bio}</Lead>
            <div className={cx(ui.buttons, styles.buttons)}>
              <Button href={about.cv.href} primary>
                {about.cv.label}
              </Button>
              <Button href={about.link.href}>{about.link.label}</Button>
            </div>
          </div>
          <div className={styles.heroMedia}>
            <Media
              image={about.portrait}
              alt={`Portrait of ${site.name}`}
              label="Portrait"
              ratio="4 / 5"
              sizes="(min-width: 480px) 400px, 100vw"
            />
          </div>
        </section>

        <Anchors
          items={[
            ["Experience", "experience"],
            ["Education", "education"],
            ["Awards", "awards"],
            ["Activities", "activities"],
            ["Skills", "skills"],
          ]}
        />

        <CvSection id="experience" title="Experience">
          <EntryRows entries={about.experience} />
        </CvSection>
        <CvSection id="education" title="Education">
          <EntryRows entries={about.education} />
        </CvSection>
        <CvSection id="awards" title="Awards">
          <EntryRows entries={about.awards} />
        </CvSection>
        <CvSection id="activities" title="Activities">
          <EntryRows entries={about.activities} />
        </CvSection>
        <CvSection id="skills" title="Skills" last>
          <div className={styles.skills}>
            {about.skills.map((group, i) => (
              <div key={i} className={styles.group}>
                <span className={ui.when}>{group.group}</span>
                <div className={styles.groupItems}>
                  <Chips items={group.items} />
                </div>
              </div>
            ))}
          </div>
        </CvSection>
      </main>
      <Footer />
    </>
  );
}
