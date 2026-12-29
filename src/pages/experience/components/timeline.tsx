import React from "react";
import { CompanyExperience } from "../../../interfaces/company-experience";
import { CompanyCard } from "./company-card";
import { NodeMarker } from "./node-maker";
import styles from "./Timeline.module.css";

interface TimelineProps {
  companies: CompanyExperience[];
}

/* Single column: the line and its nodes on the left, one card per company on the right */
export const Timeline: React.FC<TimelineProps> = ({ companies }) => {
  return (
    <section className={styles.timeline} aria-label="Work experience">
      <div className={styles.line} aria-hidden="true" />
      {companies.map((company) => (
        <div key={company.id} className={styles.row}>
          <NodeMarker />
          <CompanyCard company={company} />
        </div>
      ))}
    </section>
  );
};
