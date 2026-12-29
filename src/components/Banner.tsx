import React from "react";
import styles from "./Banner.module.css";

interface BannerProps {
  image: string;
}

export const Banner: React.FC<BannerProps> = ({ image }) => {
  return (
    <div className={styles.banner}>
      <img src={image} alt="An something" />
    </div>
  );
};
