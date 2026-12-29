import axios from "axios";
import fileDownload from "js-file-download";

import { Banner, Button } from "@components/";
import { bannerHome, victor } from "@assets/img";
import { Technologies } from "./technologies/Technologies";
import { Experience } from "./experience/Experience";
import { INTRO, RESUME } from "./intro";
import { useI18n } from "@/i18n";
import { letterSpaced } from "@/utils/letterSpaced";
import styles from "./Home.module.css";

export const Home = () => {
  const { t, localize } = useI18n();
  const intro = localize(INTRO);
  const resume = localize(RESUME);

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
                  {intro.greeting} <strong>Víctor Rolack</strong>,<br />
                  <strong>{intro.role}</strong>
                </h2>
                {intro.paragraphs.map((paragraph) => (
                  <p key={paragraph} className={styles.paragraph}>
                    {paragraph}
                  </p>
                ))}
                <div className={styles.resume}>
                  <Button
                    onClick={() =>
                      handleDownload(resume.url, resume.filename)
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
