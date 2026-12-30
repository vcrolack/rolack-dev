import { useState } from "react";
import { Banner, Project } from "@components/";
import { bannerHome } from "@assets/img";
import { cx } from "@/utils/cx";
import { useI18n, type Dictionary } from "@/i18n";
import { letterSpaced } from "@/utils/letterSpaced";
import { projects, areas as filters, AreaKey } from "./projects";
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
        <h2>{letterSpaced(t.portfolio.title)}</h2>
        <CaseStudy />
        <div className={styles.filters}>
          {FILTER_BUTTONS.map(({ filter, label }) => (
            <p
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={cx(styles.filter, activeFilter === filter && styles.active)}
            >
              {t.portfolio.filters[label]}
            </p>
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
            />
          );
        })}
      </section>
    </div>
  );
};
