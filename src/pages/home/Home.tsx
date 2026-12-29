import axios from "axios";
import fileDownload from "js-file-download";

import { Banner, Button } from "@components/";
import { bannerHome, victor } from "@assets/img";
import { Technologies } from "./technologies/Technologies";
import { Experience } from "./experience/Experience";
import { useI18n } from "@/i18n";
import { letterSpaced } from "@/utils/letterSpaced";
import styles from "./Home.module.css";

export const Home = () => {
  const { t } = useI18n();

  const handleDownload = (url: string, filename: string) => {
    axios
      .get(url, {
        responseType: "blob",
      })
      .then((res) => {
        fileDownload(res.data, filename);
      });
  };

  return (
    <div className="page">
      <Banner image={bannerHome} />
      <section id="who-i-am">
        <div className={styles.cards}>
          <div className={styles.card}>
            <div className={styles.photo}>
              <img src={victor} alt="" />
            </div>
            <div className={styles.aboutMe}>
              <div className={styles.info}>
                <h2 className={styles.welcome}>{letterSpaced(t.home.welcome)}</h2>
                <h2 className={styles.subtitle}>
                  My name is <strong>Víctor Rolack</strong>,<br />
                  <strong>Senior Full Stack Developer</strong>
                </h2>
                <p className={styles.paragraph}>
                  I am a Senior Full Stack Developer with 5 years of experience
                  designing and implementing robust, scalable, and future-proof
                  software solutions. My development philosophy rests on a
                  simple premise: software shouldn&apos;t just work today; it must be
                  mature and resilient enough to scale long-term without
                  introducing technical debt.
                </p>

                <p className={styles.paragraph}>
                  Throughout my career—navigating the fast-paced environment of
                  startups to the high-stakes demands of major retail
                  corporations—I have honed an approach focused on Clean
                  Architecture, solid design patterns, and the Single
                  Responsibility Principle. I firmly believe that high-quality
                  code is inherently testable, features flawless error handling,
                  and prioritizes long-term maintainability.
                </p>
                <div className={styles.resume}>
                  <Button
                    onClick={() =>
                      handleDownload("/curriculum.pdf", "resume.pdf")
                    }
                  >
                    {t.home.resume}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Experience />
      <Technologies />
    </div>
  );
};
