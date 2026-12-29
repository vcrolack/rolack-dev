import React from "react";
import { StackLogo } from "@components/";
import { ExperienceData } from "./experienceData";
import { cx } from "@/utils/cx";
import { useI18n } from "@/i18n";
import { formatMonth } from "../../experience/utils/date";
import styles from "./ExperienceCard.module.css";

interface ExperienceCardProps {
  experience: ExperienceData;
  isActive: boolean;
}

export const ExperienceCard = React.forwardRef<
  HTMLDivElement,
  ExperienceCardProps
>(({ experience, isActive }, ref) => {
  const { t, lang, localize } = useI18n();
  const { card } = t.experience;

  return (
    <div
      ref={ref}
      id={`experience-card-${experience.id}`}
      className={cx(styles.card, isActive && styles.active)}
    >
      <div className={styles.workplaceImage}>
        <img src={experience.logo} alt={t.experience.logoAlt(experience.company)} />
      </div>
      <div className={styles.content}>
        <div className={styles.company}>
          <p> {experience.company} </p>
        </div>
        <p>
          {" "}
          <strong>{card.position}</strong> {localize(experience.role)}{" "}
        </p>
        <div>
          <strong>{card.jobDescription}</strong>
          <p> {localize(experience.taskDescription)} </p>
        </div>
        <p>
          {" "}
          <strong>{card.startedIn}</strong> {formatMonth(experience.startDate, lang)}{" "}
        </p>
        {experience.endDate && (
          <p>
            {" "}
            <strong>{card.endedIn}</strong> {formatMonth(experience.endDate, lang)}{" "}
          </p>
        )}
        <div className={styles.technologiesBlock}>
          <strong>{card.technologies}</strong>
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
