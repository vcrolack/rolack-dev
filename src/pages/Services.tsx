import React from "react";

import { bannerHome } from "../assets/img";
import { ReactLogo, Django } from "../assets/stackLogos";
import { Banner, Service } from "@components/";
import { useI18n, type Localized } from "@/i18n";
import { letterSpaced } from "@/utils/letterSpaced";
import styles from "./Services.module.css";

const FRONTEND: Localized<{ description: string; list: string[] }> = {
  en: {
    description:
      "In the front-end area I have skills from the design of the application to its programming. To design I use Adobe XD to create high fidelity mockups. To bring the application to life, I use ReactJS library to create a user-friendly interface and an unforgettable user experience. For styling I use Bootstrap and SCSS to create eye-catching and pleasant interfaces.",
    list: [
      "High fidelity mockups",
      "Programming interfaces",
      "Create a great experience",
    ],
  },
  es: {
    description:
      "En el área front-end tengo habilidades que van desde el diseño de la aplicación hasta su programación. Para diseñar uso Adobe XD y creo mockups de alta fidelidad. Para dar vida a la aplicación, uso la librería ReactJS y construyo una interfaz amigable y una experiencia de usuario inolvidable. Para los estilos uso Bootstrap y SCSS, creando interfaces atractivas y agradables.",
    list: [
      "Mockups de alta fidelidad",
      "Programación de interfaces",
      "Crear una gran experiencia",
    ],
  },
};

const BACKEND: Localized<{ description: string; list: string[] }> = {
  en: {
    description:
      "In the back-end area I am skilled in the development of a rest API with database modeling for engines such as MySQL and SQL Server with different tools, such as Express, Django and Fast API.",
    list: ["API rest", "Database model", "Authentication service"],
  },
  es: {
    description:
      "En el área back-end tengo experiencia en el desarrollo de APIs REST con modelado de bases de datos para motores como MySQL y SQL Server, usando distintas herramientas como Express, Django y FastAPI.",
    list: [
      "API REST",
      "Modelado de bases de datos",
      "Servicio de autenticación",
    ],
  },
};

export const Services = () => {
  const { t, localize } = useI18n();
  const frontend = localize(FRONTEND);
  const backend = localize(BACKEND);

  return (
    <div className="page">
      <Banner image={bannerHome} />
      <div className="section-title">
        <h2>{letterSpaced(t.services.title)}</h2>
      </div>
      <section id="services" className={styles.services}>
        <Service
          type={"Front-end"}
          description={frontend.description}
          icon={ReactLogo}
          list={frontend.list}
        />
        <Service
          type={"Back-end"}
          description={backend.description}
          icon={Django}
          list={backend.list}
        />
      </section>
    </div>
  );
};
