"use client";

import { useState } from "react";
import type { Project } from "@/content/projects";
import { ProjectTile, cx } from "./ui";
import styles from "./WorksGrid.module.css";

export function WorksGrid({ projects, categories }: { projects: Project[]; categories: string[] }) {
  const [active, setActive] = useState<string | null>(null);
  const shown = active ? projects.filter((project) => project.category === active) : projects;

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
      <section aria-label="Projects" className={styles.grid}>
        {shown.map((project) => (
          <ProjectTile
            key={project.slug}
            project={project}
            sizes="(min-width: 1280px) 33vw, (min-width: 860px) 50vw, 100vw"
            detailed
          />
        ))}
      </section>
    </>
  );
}
