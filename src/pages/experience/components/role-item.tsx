// src/components/experience/RoleItem.tsx
import { Role } from "../../../interfaces/role";
import { DateRange } from "./date-range";
import { TechTag } from "./tech-tag";
import styles from "./Timeline.module.css";

export function RoleItem({ role }: { role: Role }) {
  return (
    <li className={styles.role}>
      <div className={styles.roleHead}>
        <h3 className={styles.roleTitle}>{role.title}</h3>
        <DateRange start={role.start} end={role.end} />
      </div>

      {role.description?.length > 0 && (
        <ul className={styles.description}>
          {role.description.map((d, i) => (
            <p key={i}>{d}</p>
          ))}
        </ul>
      )}

      {role.stack && role.stack.length > 0 && (
        <div className={styles.tags}>
          {role.stack.map((t) => (
            <TechTag key={t} imgTech={t} />
          ))}
        </div>
      )}
    </li>
  );
}
