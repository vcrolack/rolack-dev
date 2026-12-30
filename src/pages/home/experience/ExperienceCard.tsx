import React from "react";
import { StackLogo } from "@components/";
import { cx } from "@/utils/cx";
import { useI18n } from "@/i18n";
import type { CompanyExperience } from "../../../interfaces/company-experience";
import { formatMonth } from "../../experience/utils/date";
import { byRecency } from "../../experience/utils/roles";
import styles from "./ExperienceCard.module.css";

interface ExperienceCardProps {
  company: CompanyExperience;
  isActive: boolean;
}

/**
 * One company in the home carousel: its latest role, that role's summary
 * and stack, and the time from the first role to the last one.
 */
export const ExperienceCard = React.forwardRef<
  HTMLDivElement,
  ExperienceCardProps
>(({ company, isActive }, ref) => {
  const { t, lang, localize } = useI18n();
  const { card } = t.experience;

  const roles = byRecency(company.roles);
  const latest = roles[0];
  const start = roles[roles.length - 1].start;
  const [summary] = localize(latest.description);

  return (
    <div
      ref={ref}
      id={`experience-card-${company.id}`}
      className={cx(styles.card, isActive && styles.active)}
    >
      <div className={styles.workplaceImage}>
        {company.logoUrl ? (
          <img
            src={company.logoUrl}
            alt={t.experience.logoAlt(company.company)}
          />
        ) : (
          <div className={styles.logoFallback}>{company.company}</div>
        )}
      </div>
      <div className={styles.content}>
        <div className={styles.company}>
          <p>{company.company}</p>
        </div>
        <p>
          <strong>{card.position}</strong> {localize(latest.title)}
        </p>
        {summary && (
          <div>
            <strong>{card.jobDescription}</strong>
            <p>{summary}</p>
          </div>
        )}
        <p>
          <strong>{card.startedIn}</strong> {formatMonth(start, lang)}
        </p>
        {latest.end && (
          <p>
            <strong>{card.endedIn}</strong> {formatMonth(latest.end, lang)}
          </p>
        )}
        {latest.stack && latest.stack.length > 0 && (
          <div className={styles.technologiesBlock}>
            <strong>{card.technologies}</strong>
            <div className={styles.technologies}>
              {latest.stack.map((tech) => (
                <StackLogo width="40px" height="40px" key={tech} logo={tech} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
});

ExperienceCard.displayName = "ExperienceCard";
