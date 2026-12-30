import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import styles from "./Footer.module.css";

export const Footer = () => {
  return (
    <div className={styles.footer}>
      <div className={styles.content}>
        <div className={styles.description}>
          <p>&copy;ROLACK DEV - {new Date().getFullYear()}</p>
        </div>
        <div className={styles.social}>
          <a
            rel="noopener noreferrer"
            target="_blank"
            href="https://github.com/vcrolack"
          >
            <FontAwesomeIcon size="3x" icon={faGithub} />
          </a>
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://www.linkedin.com/in/rolack-victor/"
          >
            <FontAwesomeIcon size="3x" icon={faLinkedin} />
          </a>
        </div>
      </div>
    </div>
  );
};
