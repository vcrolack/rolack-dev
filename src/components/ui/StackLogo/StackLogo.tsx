import React from "react";
import { techName } from "../../../assets/stackLogos";
import styles from "./StackLogo.module.css";

interface StackLogoProps {
  logo: string;
  page?: string | null | undefined;
  width?: string;
  height?: string;
}

export const StackLogo: React.FC<StackLogoProps> = ({
  logo,
  page,
  width = "70px",
  height = "70px",
}) => {
  return (
    <div className={styles.logo} style={{ width, height }}>
      {page ? (
        <a rel="noopener noreferrer" target="_blank" href={page}>
          <img src={logo} alt={techName(logo)} loading="lazy" decoding="async" />
        </a>
      ) : (
        <img src={logo} alt={techName(logo)} loading="lazy" decoding="async" />
      )}
    </div>
  );
};
