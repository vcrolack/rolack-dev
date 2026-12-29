import React from "react";
import { Title } from "./Title";
import { Text } from "./Text";
import { StackLogo } from "./StackLogo";
import { Button } from "./Button";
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
  return (
    <div className={styles.card}>
      <div id="container-detail-project-card" className={styles.detail}>
        <div className={styles.image}>
          <img src={img} alt="An  about the project" />
        </div>
        <div className={styles.info}>
          <div className={styles.title}>
            <Title text={name} />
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
                  deployed site
                </a>
              )}

              <a rel="noopener noreferrer" target="_blank" href={githubUrl}>
                <Button>View source code</Button>
              </a>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
