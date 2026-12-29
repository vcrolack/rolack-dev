import React from "react";
import styles from "./Service.module.css";

interface ServiceProps {
  type: string;
  description: string;
  icon: string;
  list: string[];
}

export const Service: React.FC<ServiceProps> = ({
  type,
  description,
  icon,
  list,
}) => {
  return (
    <div className={styles.service}>
      <div className={styles.left}>
        <div className={styles.title}>
          <h2>{type}</h2>
        </div>
        <div className={styles.logo}>
          <img src={icon} alt="" />
        </div>
      </div>
      <div className={styles.right}>
        <div className={styles.description}>
          <p>{description}</p>
          {list.map((item, index) => {
            return <li key={index}>{item}</li>;
          })}
        </div>
      </div>
    </div>
  );
};
