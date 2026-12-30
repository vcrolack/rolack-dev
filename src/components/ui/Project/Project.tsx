import React from "react";
import { Title } from "../Title/Title";
import { Text } from "../Text/Text";
import { StackLogo } from "../StackLogo/StackLogo";
import { ButtonLink } from "../../input/Button/Button";
import { useI18n } from "@/i18n";
import styles from "./Project.module.css";

interface ProjectProps {
  githubUrl: string;
  name: string;
  description: string;
  img: string;
  stack: string[];
  urlDeployed: string;
}

export const Project: React.FC<ProjectProps> = ({
  githubUrl,
  name,
  description,
  img,
  stack,
  urlDeployed,
}) => {
  const { t } = useI18n();

  return (
    <div className={styles.card}>
      <div id="container-detail-project-card" className={styles.detail}>
        <div className={styles.image}>
          <img
            src={img}
            alt={t.portfolio.imageAlt(name)}
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className={styles.info}>
          <div className={styles.title}>
            <Title as="h3" text={name} />
          </div>
          <div className={styles.description}>
            <Text text={description} />
            {stack && (
              <div className={styles.stack}>
                {stack.map((logo, index) => (
                  <StackLogo
                    key={index}
                    logo={logo}
                    width="30px"
                    height="30px"
                  />
                ))}
              </div>
            )}
          </div>

          <section className={styles.actions}>
            <div className={styles.buttons}>
              {urlDeployed && (
                <a
                  rel="noopener noreferrer"
                  className={styles.textButton}
                  target="_blank"
                  href={urlDeployed}
                >
                  {t.portfolio.deployedSite}
                </a>
              )}

              <ButtonLink
                rel="noopener noreferrer"
                target="_blank"
                href={githubUrl}
              >
                {t.portfolio.sourceCode}
              </ButtonLink>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
