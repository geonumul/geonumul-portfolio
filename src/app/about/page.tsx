import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Bio, Btn, Chips, Hello, Rows, Schools, Section, Timeline, Title, ui } from "@/components/ui";
import { about } from "@/content/about";
import { emailHref, site } from "@/content/site";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
      <Header active="about" />
      <main id="main" className={ui.wrap}>
        <section className={ui.pageHead}>
          <Hello>{about.eyebrow}</Hello>
          <Title>About</Title>
          <Bio>{about.bio}</Bio>
          <div className={ui.links}>
            <Btn href={emailHref} main>
              Email
            </Btn>
            {site.links.map((link) => (
              <Btn key={link.label} href={link.href}>
                {link.label}
              </Btn>
            ))}
          </div>
        </section>

        <Section id="experience" title="Experience">
          <Timeline entries={about.experience} />
        </Section>
        <Section id="education" title="Education">
          <Schools entries={about.education} />
        </Section>
        <Section id="awards" title="Awards" count={about.awards.length}>
          <Rows entries={about.awards} />
        </Section>
        <Section id="activities" title="Activities" count={about.activities.length}>
          <Rows entries={about.activities} />
        </Section>
        <Section id="skills" title="Skills">
          <ul className={ui.rows}>
            {about.skills.map((group) => (
              <li key={group.group}>
                <span className={ui.rowWhen}>{group.group}</span>
                <Chips items={group.items} className={ui.rowChips} />
              </li>
            ))}
          </ul>
        </Section>
      </main>
      <Footer />
    </>
  );
}
