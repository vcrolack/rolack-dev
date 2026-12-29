import React from "react";

import { Title } from "@components/";
import { useI18n } from "@/i18n";
import { Frontend, Backend, Tools } from ".";
import styles from "./Technologies.module.css";

export const Technologies = () => {
  const { t } = useI18n();

  return (
    <section id="my-stack" className={styles.section}>
      <div className="section-title">
        <Title text={t.stack.title} />
      </div>
      <div id="technologies" className={styles.stack}>
        <Frontend />

        <Backend />

        <Tools />
      </div>
    </section>
  );
};
