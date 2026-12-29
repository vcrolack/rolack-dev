// src/components/experience/CompanyCard.tsx
import { CompanyExperience } from "../../../interfaces/company-experience";
import { RoleItem } from "./role-item";
import styles from "./Timeline.module.css";

export function CompanyCard({ company }: { company: CompanyExperience }) {
  const { company: companyName, website, location, logoUrl, roles } = company;
  return (
    <article className={styles.company} aria-label={companyName}>
      <header className={styles.companyHead}>
        {logoUrl && (
          <img src={logoUrl} alt={`${name} logo`} className={styles.logo} />
        )}
        <div>
          <h2 className={styles.companyName}>
            {website ? (
              <a href={website} target="_blank" rel="noreferrer">
                {companyName}
              </a>
            ) : (
              ""
            )}
          </h2>
          {location && <p className={styles.location}>{location}</p>}
        </div>
      </header>

      <ol className={styles.roles} aria-label={`Roles en ${name}`}>
        {roles
          .slice()
          .sort(
            (a, b) => new Date(b.start).getTime() - new Date(a.start).getTime()
          )
          .map((role) => (
            <RoleItem key={role.id} role={role} />
          ))}
      </ol>
    </article>
  );
}
