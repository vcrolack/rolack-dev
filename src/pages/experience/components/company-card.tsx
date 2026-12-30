import { CompanyExperience } from "../../../interfaces/company-experience";
import { cx } from "@/utils/cx";
import { useI18n } from "@/i18n";
import { byRecency } from "../utils/roles";
import { RoleItem } from "./role-item";
import styles from "./Timeline.module.css";

export function CompanyCard({ company }: { company: CompanyExperience }) {
  const { t, localize } = useI18n();
  const { company: companyName, website, location, logoUrl, roles } = company;
  const sortedRoles = byRecency(roles);

  return (
    <article className={styles.company} aria-label={companyName}>
      <header className={styles.companyHead}>
        {logoUrl && (
          <img
            src={logoUrl}
            alt={t.experience.logoAlt(companyName)}
            className={styles.logo}
            loading="lazy"
            decoding="async"
          />
        )}
        <div>
          <h2 className={styles.companyName}>
            {website ? (
              <a href={website} target="_blank" rel="noreferrer">
                {companyName}
              </a>
            ) : (
              companyName
            )}
          </h2>
          {location && <p className={styles.location}>{localize(location)}</p>}
        </div>
      </header>

      {/* Several roles read as a progression, joined by a thin inner line */}
      <ol
        className={cx(styles.roles, sortedRoles.length > 1 && styles.progression)}
        aria-label={t.experience.rolesAt(companyName)}
      >
        {sortedRoles.map((role, index) => (
          <RoleItem key={role.id} role={role} isLatest={index === 0} />
        ))}
      </ol>
    </article>
  );
}
