import React from "react";
import { Banner, Title } from "../../components";
import { bannerHome } from "../../assets/img";
import { Timeline } from "./components/timeline";
import { EXPERIENCE } from "./data/experience.data";
import { useI18n } from "@/i18n";
import { letterSpaced } from "@/utils/letterSpaced";

export const Experience: React.FC = () => {
  const { t } = useI18n();

  return (
    <section className="page">
      <Banner image={bannerHome} />
      <div className="section-title">
        <Title text={letterSpaced(t.experience.title)} />
      </div>
      <div>
        <Timeline companies={EXPERIENCE} />
      </div>
    </section>
  );
};
