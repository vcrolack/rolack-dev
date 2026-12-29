import React from "react";
import {
  faChevronLeft,
  faChevronRight,
  faCircle,
  faCircleDot,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import styles from "./BulletController.module.css";

interface BulletControllerProps {
  data: any[];
  activeCard: number;
  setActiveCard: React.Dispatch<React.SetStateAction<number>>;
  refs: any;
}

export const BulletController: React.FC<BulletControllerProps> = ({
  data,
  activeCard,
  setActiveCard,
  refs,
}) => {
  const { containerRef, cardsRef } = refs;

  const handleNext = () => {
    const nextIndex = (activeCard + 1) % data.length;
    setActiveCard(nextIndex);

    if (cardsRef.current[nextIndex]) {
      const scrollPosition =
        cardsRef.current[nextIndex].offsetLeft -
        containerRef.current.offsetWidth / 2 +
        cardsRef.current[nextIndex].offsetWidth / 2;
      containerRef.current.scrollLeft = scrollPosition;
    }
  };

  const handlePrev = () => {
    setActiveCard(
      (prevActiveCard) => (prevActiveCard - 1 + data.length) % data.length
    );
  };

  return (
    <div className={styles.controller}>
      <div className={styles.arrow}>
        <FontAwesomeIcon
          size="5x"
          icon={faChevronLeft}
          onClick={handlePrev}
        />
      </div>

      <div className={styles.bullets}>
        {data.map((experience, index) => (
          <FontAwesomeIcon
            key={experience.id}
            size="2x"
            icon={index === activeCard ? faCircleDot : faCircle}
            className={index === activeCard ? styles.active : undefined}
          />
        ))}
      </div>

      <div className={styles.arrow}>
        <FontAwesomeIcon
          size="5x"
          icon={faChevronRight}
          onClick={handleNext}
        />
      </div>
    </div>
  );
};
