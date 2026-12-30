import React from "react";
import {
  faChevronLeft,
  faChevronRight,
  faCircle,
  faCircleDot,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { cx } from "@/utils/cx";
import styles from "./BulletController.module.css";

interface BulletControllerProps {
  /** One entry per card; label names it for screen readers. */
  data: Array<{ id: React.Key; label: string }>;
  activeCard: number;
  setActiveCard: React.Dispatch<React.SetStateAction<number>>;
  labels: {
    previous: string;
    next: string;
    show: (label: string) => string;
  };
}

/** Arrows and bullets of a carousel: move one card, or jump to any card. */
export const BulletController: React.FC<BulletControllerProps> = ({
  data,
  activeCard,
  setActiveCard,
  labels,
}) => {
  const move = (step: number) =>
    setActiveCard((active) => (active + step + data.length) % data.length);

  return (
    <div className={styles.controller}>
      <button
        type="button"
        className={styles.arrow}
        aria-label={labels.previous}
        onClick={() => move(-1)}
      >
        <FontAwesomeIcon size="5x" icon={faChevronLeft} />
      </button>

      <div className={styles.bullets}>
        {data.map(({ id, label }, index) => {
          const isActive = index === activeCard;
          return (
            <button
              key={id}
              type="button"
              className={cx(styles.bullet, isActive && styles.active)}
              aria-label={labels.show(label)}
              aria-current={isActive}
              onClick={() => setActiveCard(index)}
            >
              <FontAwesomeIcon
                size="2x"
                icon={isActive ? faCircleDot : faCircle}
              />
            </button>
          );
        })}
      </div>

      <button
        type="button"
        className={styles.arrow}
        aria-label={labels.next}
        onClick={() => move(1)}
      >
        <FontAwesomeIcon size="5x" icon={faChevronRight} />
      </button>
    </div>
  );
};
