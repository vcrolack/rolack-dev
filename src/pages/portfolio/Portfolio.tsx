import { useState } from "react";
import { Banner, Project, Spaced } from "@components/";
import { bannerHome } from "@assets/img";
import { cx } from "@/utils/cx";
import { useI18n, type Dictionary } from "@/i18n";
import { projects, areas as filters, AreaKey } from "./projects";
import { CASE_STUDIES } from "./caseStudy";
import { CaseStudy } from "./components/CaseStudy/CaseStudy";
import styles from "./Portfolio.module.css";

const FILTER_BUTTONS: {
  filter: AreaKey;
  label: keyof Dictionary["portfolio"]["filters"];
}[] = [
  { filter: filters.All, label: "all" },
  { filter: filters.Frontend, label: "frontend" },
  { filter: filters.Backend, label: "backend" },
  { filter: filters.Others, label: "others" },
];

export const Portfolio = () => {
  const { t, localize } = useI18n();
  const [activeFilter, setActiveFilter] = useState<AreaKey>(filters.All);
  const projectsFiltered = projects.filter(
    (project) => project.area === activeFilter || activeFilter === filters.All,
  );

  return (
    <div className="page">
      <Banner image={bannerHome} />
      <div className={styles.header}>
        <h2>
          <Spaced>{t.portfolio.title}</Spaced>
        </h2>
        {CASE_STUDIES.map((study) => (
          <CaseStudy key={study.id} study={study} />
        ))}
        <div
          className={styles.filters}
          role="group"
          aria-label={t.portfolio.filtersLabel}
        >
          {FILTER_BUTTONS.map(({ filter, label }) => (
            <button
              key={filter}
              type="button"
              aria-pressed={activeFilter === filter}
              onClick={() => setActiveFilter(filter)}
              className={cx(styles.filter, activeFilter === filter && styles.active)}
            >
              {t.portfolio.filters[label]}
            </button>
          ))}
        </div>
      </div>
      <section id="projects" className={styles.projects}>
        {projectsFiltered.map((project, index) => {
          return (
            <Project
              key={index}
              githubUrl={project.githubUrl}
              name={project.name}
              description={localize(project.description)}
              img={project.img}
              stack={project.stack}
              urlDeployed={project.urlDeployed ? project.urlDeployed : ""}
              inProgress={project.inProgress}
            />
          );
        })}
      </section>
    </div>
  );
};
