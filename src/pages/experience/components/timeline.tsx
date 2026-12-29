import React, { useEffect } from "react";
import { CompanyExperience } from "../../../interfaces/company-experience";
import { CompanyCard } from "./company-card";
import { NodeMarker } from "./node-maker";
import { cx } from "@/utils/cx";
import styles from "./Timeline.module.css";

interface TimelineProps {
  companies: CompanyExperience[];
}

export const Timeline: React.FC<TimelineProps> = ({ companies }) => {
  return (
    <section className={styles.timeline} aria-label="Experiencia cronológica">
      <div className={styles.line} aria-hidden="true" />
      {companies.map((company, i) => {
        const sideClass = i % 2 === 0 ? styles.rowLeft : styles.rowRight; // alternate sides on desktop
        return (
          <div key={company.id} className={cx(styles.row, sideClass)}>
            <CompanyCard company={company} />
            <NodeMarker />
          </div>
        );
      })}
    </section>
  );
};
