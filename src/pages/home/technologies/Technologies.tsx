import React from "react";

import { Title } from "@components/";
import { Frontend, Backend, Tools } from ".";
import styles from "./Technologies.module.css";

export const Technologies = () => {
  return (
    <section id="my-stack" className={styles.section}>
      <div className="section-title">
        <Title text="MY STACK" />
      </div>
      <div id="technologies" className={styles.stack}>
        <Frontend />

        <Backend />

        <Tools />
      </div>
    </section>
  );
};
