import { useEffect, useRef, useState } from "react";
import { Title, BulletController, Spaced } from "@components/";
import { EXPERIENCE } from "../../experience/data/experience.data";
import { ExperienceCard } from "./ExperienceCard";
import { useI18n } from "@/i18n";
import styles from "./Experience.module.css";

const BULLETS = EXPERIENCE.map(({ id, company }) => ({ id, label: company }));

export const Experience = () => {
  const { t } = useI18n();
  const [activeCard, setActiveCard] = useState<number>(0);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (cardsRef.current[0] && containerRef.current) {
      const cardWidth = cardsRef.current[0].offsetWidth;
      const containerWidth = containerRef.current.offsetWidth;
      const initialScrollPosition = containerWidth / 2 - cardWidth / 2;

      containerRef.current.style.transform = `translateX(${initialScrollPosition}px)`;
    }
  }, []);

  useEffect(() => {
    if (cardsRef.current[activeCard] && containerRef.current) {
      const cardWidth = cardsRef.current[activeCard]!.offsetWidth;
      const containerWidth = containerRef.current.offsetWidth;
      const scrollPosition =
        containerWidth / 2 -
        cardWidth / 2 -
        cardsRef.current[activeCard]!.offsetLeft;

      containerRef.current.style.transform = `translateX(${scrollPosition}px)`;
    }
  }, [activeCard]);

  return (
    <section id="experience" className={styles.experience}>
      <div className="section-title">
        <Title text={<Spaced>{t.experience.title}</Spaced>} />
      </div>
      <div className={styles.track} ref={containerRef}>
        <div className={styles.cards}>
          {EXPERIENCE.map((company, index) => (
            <ExperienceCard
              key={company.id}
              company={company}
              isActive={index === activeCard}
              ref={(el) => {
                cardsRef.current[index] = el;
              }}
            />
          ))}
        </div>
      </div>
      <BulletController
        data={BULLETS}
        activeCard={activeCard}
        setActiveCard={setActiveCard}
        labels={t.experience.carousel}
      />
    </section>
  );
};
