import { useI18n } from "@/i18n";
import type { CaseStudyEntry } from "../../caseStudy";
import styles from "./CaseStudy.module.css";

/** One case study at the top of the portfolio. */
export const CaseStudy = ({
  study: { id, tags, content },
}: {
  study: CaseStudyEntry;
}) => {
  const { t, localize } = useI18n();
  const labels = t.portfolio.caseStudy;
  const study = localize(content);
  const titleId = `case-study-${id}`;

  return (
    <article className={styles.caseStudy} aria-labelledby={titleId}>
      <span className={styles.eyebrow}>{labels.eyebrow}</span>
      <h3 id={titleId} className={styles.title}>
        {study.title}
      </h3>
      <p className={styles.context}>{study.context}</p>
      <p className={styles.summary}>{study.summary}</p>

      <div className={styles.columns}>
        <section className={styles.block}>
          <h4>{labels.challenge}</h4>
          <p>{study.challenge}</p>
        </section>
        <section className={styles.block}>
          <h4>{labels.approach}</h4>
          <ul>
            {study.approach.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ul>
        </section>
        <section className={styles.block}>
          <h4>{labels.outcome}</h4>
          <ul>
            {study.outcome.map((result) => (
              <li key={result}>{result}</li>
            ))}
          </ul>
        </section>
      </div>

      <ul className={styles.tags} aria-label={labels.technologies}>
        {tags.map((tag) => (
          <li key={tag} className={styles.tag}>
            {tag}
          </li>
        ))}
      </ul>
    </article>
  );
};
