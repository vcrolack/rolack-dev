import React from "react";
import { StackLogo } from "@components/";
import { ExperienceData } from "./experienceData";
import { cx } from "@/utils/cx";
import styles from "./ExperienceCard.module.css";

interface ExperienceCardProps {
  experience: ExperienceData;
  isActive: boolean;
}

export const ExperienceCard = React.forwardRef<
  HTMLDivElement,
  ExperienceCardProps
>(({ experience, isActive }, ref) => {
  return (
    <div
      ref={ref}
      id={`experience-card-${experience.id}`}
      className={cx(styles.card, isActive && styles.active)}
    >
      <div className={styles.workplaceImage}>
        <img src={experience.logo} alt={`${experience.company} logo`} />
      </div>
      <div className={styles.content}>
        <div className={styles.company}>
          <p> {experience.company} </p>
        </div>
        <p>
          {" "}
          <strong>Position</strong> {experience.role}{" "}
        </p>
        <div>
          <strong>Job description</strong>
          <p> {experience.taskDescription} </p>
        </div>
        <p>
          {" "}
          <strong>Started in</strong> {experience.startDate}{" "}
        </p>
        {experience.endDate && (
          <p>
            {" "}
            <strong>Ended in</strong> {experience.endDate}{" "}
          </p>
        )}
        <div className={styles.technologiesBlock}>
          <strong>Technologies used</strong>
          <div className={styles.technologies}>
            {experience.technologies.map((tech, index) => (
              <StackLogo width="40px" height="40px" key={index} logo={tech} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
});

ExperienceCard.displayName = "ExperienceCard";
