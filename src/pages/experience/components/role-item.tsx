import { Fragment, isValidElement, useId, useState, type ReactNode } from "react";
import { Role } from "../../../interfaces/role";
import { cx } from "@/utils/cx";
import { useI18n } from "@/i18n";
import { DateRange } from "./date-range";
import { TechTag } from "./tech-tag";
import styles from "./Timeline.module.css";

/* Text and fragments become paragraphs; other elements (like headings) render as they are */
const renderBlock = (block: ReactNode, index: number) =>
  typeof block === "string" ||
  (isValidElement(block) && block.type === Fragment) ? (
    <p key={index}>{block}</p>
  ) : (
    <Fragment key={index}>{block}</Fragment>
  );

interface RoleItemProps {
  role: Role;
  /* The most recent role of a company is always shown in full;
     earlier ones start collapsed behind a toggle */
  isLatest: boolean;
}

export function RoleItem({ role, isLatest }: RoleItemProps) {
  const { t, localize } = useI18n();
  const [isExpanded, setIsExpanded] = useState(isLatest);
  const detailsId = useId();
  const description = localize(role.description);
  const hasDescription = description.length > 0;
  const canToggle = hasDescription && !isLatest;

  return (
    <li className={cx(styles.role, isLatest && styles.latest)}>
      <div className={styles.roleHead}>
        <h3 className={styles.roleTitle}>{localize(role.title)}</h3>
        <DateRange start={role.start} end={role.end} />
      </div>

      {hasDescription && (
        <div
          id={canToggle ? detailsId : undefined}
          className={cx(styles.details, isExpanded && styles.detailsOpen)}
        >
          <div className={styles.detailsInner}>
            <div className={styles.description}>
              {description.map(renderBlock)}
            </div>
          </div>
        </div>
      )}

      {role.stack && role.stack.length > 0 && (
        <div className={styles.tags}>
          {role.stack.map((t) => (
            <TechTag key={t} imgTech={t} />
          ))}
        </div>
      )}

      {canToggle && (
        <button
          type="button"
          className={cx(styles.toggle, isExpanded && styles.toggleOpen)}
          aria-expanded={isExpanded}
          aria-controls={detailsId}
          onClick={() => setIsExpanded((open) => !open)}
        >
          {isExpanded ? t.experience.hideDetails : t.experience.showDetails}
          <span className={styles.chevron} aria-hidden="true" />
        </button>
      )}
    </li>
  );
}
