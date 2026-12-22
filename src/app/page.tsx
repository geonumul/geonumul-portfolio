import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Bio, Btn, Chips, Hello, Media, Pubs, Role, Schools, Section, Stats, Timeline, Title, WorkCard, ui } from "@/components/ui";
import { about } from "@/content/about";
import { projects, worksIntro } from "@/content/projects";
import { research } from "@/content/research";
import { emailHref, site } from "@/content/site";
import styles from "./page.module.css";

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="main" className={ui.wrap}>
        <section className={styles.hero}>
          <div>
            <Hello>{site.role}</Hello>
            <Title gradient>{site.name}</Title>
            <Role>{site.statement}</Role>
            <Bio>{site.intro}</Bio>
            <Chips items={site.keywords} />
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
          </div>
          <figure className={styles.photo}>
            <Media
              image={site.portrait}
              alt={`Portrait of ${site.name}`}
              ratio="1 / 1"
              sizes="(min-width: 820px) 390px, 250px"
              preload
              plain
            />
          </figure>
        </section>

        <Stats
          items={[
            [projects.length, "Projects"],
            [research.publications.length, "Papers"],
            [about.awards.length, "Awards"],
          ]}
        />

        <Section id="works" title="Works" lead={worksIntro} action={<Btn href="/works">All works</Btn>}>
          <div className={ui.works}>
            {projects.slice(0, 3).map((project) => (
              <WorkCard
                key={project.slug}
                project={project}
                sizes="(min-width: 900px) 320px, (min-width: 620px) 50vw, 100vw"
              />
            ))}
          </div>
        </Section>

        <Section
          id="research"
          title="Research"
          lead={research.statement}
          action={<Btn href="/research">All research</Btn>}
        >
          <Pubs papers={research.publications} />
        </Section>

        <Section id="experience" title="Experience" action={<Btn href="/about">More about me</Btn>}>
          <Timeline entries={about.experience.slice(0, 2)} />
        </Section>

        <Section id="education" title="Education">
          <Schools entries={about.education} />
        </Section>
      </main>
      <Footer />
    </>
  );
}
