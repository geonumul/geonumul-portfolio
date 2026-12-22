"use client";

import { useState } from "react";
import type { Project } from "@/content/projects";
import { WorkCard, cx, ui } from "./ui";
import styles from "./WorksGrid.module.css";

export function WorksGrid({ projects, categories }: { projects: Project[]; categories: string[] }) {
  const [active, setActive] = useState<string | null>(null);

  return (
    <>
      <div role="group" aria-label="Filter by category" className={styles.filter}>
        {[null, ...categories].map((category) => (
          <button
            key={category ?? "all"}
            type="button"
            aria-pressed={active === category}
            className={cx(styles.chip, active === category && styles.on)}
            onClick={() => setActive(category)}
          >
            {category ?? "All"}
          </button>
        ))}
      </div>
      <section aria-label="Projects" className={cx(ui.works, styles.grid)}>
        {projects.map((project) =>
          active && project.category !== active ? null : (
            <WorkCard
              key={project.slug}
              project={project}
              sizes="(min-width: 1040px) 506px, (min-width: 620px) 50vw, 100vw"
              as="h2"
            />
          ),
        )}
      </section>
    </>
  );
}
