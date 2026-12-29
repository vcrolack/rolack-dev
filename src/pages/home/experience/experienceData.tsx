import { Tyne, FTC, Amaris } from "../../../assets/img";
import {
  Angular,
  Azure,
  FastAPI,
  Gcp,
  JavaScript,
  MongoDB,
  NestJS,
  PostgreSQL,
  Python,
  ReactLogo,
  SQLServer,
  Sass,
  TypeScript,
} from "../../../assets/stackLogos";
import type { Localized } from "@/i18n";

export interface ExperienceData {
  id: number;
  company: string;
  role: Localized<string>;
  taskDescription: Localized<string>;
  technologies: string[];
  /** Year and month, "2022-03" */
  startDate: string;
  endDate?: string | null | undefined;
  logo: string;
}

export const experienceData: ExperienceData[] = [
  {
    id: 1,
    company: "Tyne",
    role: { en: "Full Stack developer", es: "Desarrollador Full Stack" },
    taskDescription: {
      en: "I had the opportunity to work at an early-stage startup, contributing to the development of a web application built with Angular, FastAPI, and PostgreSQL, currently deployed on Heroku. Agile methodology is followed to achieve tasks and objectives.\n It has been a great experience to learn technical skills and to understand how a startup with an amazing proposal operates.",
      es: "Tuve la oportunidad de trabajar en una startup en etapa temprana, contribuyendo al desarrollo de una aplicación web construida con Angular, FastAPI y PostgreSQL, actualmente desplegada en Heroku. Se sigue la metodología ágil para cumplir tareas y objetivos.\n Ha sido una gran experiencia para aprender habilidades técnicas y entender cómo opera una startup con una propuesta increíble.",
    },
    technologies: [TypeScript, Angular, Sass, Python, FastAPI, PostgreSQL],
    startDate: "2022-03",
    endDate: "2022-05",
    logo: Tyne,
  },
  {
    id: 2,
    company: "Falabella Tecnología Corporativa",
    role: {
      en: "Associated Software Engineer",
      es: "Ingeniero de Software Asociado",
    },
    taskDescription: {
      en: "I work in a team governed by agile methodology, aiming to provide comfort to our sellers through code. I have performed support and development tasks, among which I highlight the migration of a static website built with legacy technologies, such as jQuery, to React.",
      es: "Trabajo en un equipo regido por la metodología ágil, con el objetivo de facilitar el trabajo de nuestros vendedores a través del código. He realizado tareas de soporte y desarrollo, entre las que destaco la migración de un sitio web estático construido con tecnologías legacy, como jQuery, a React.",
    },
    technologies: [JavaScript, ReactLogo, Sass, SQLServer, MongoDB, Azure],
    startDate: "2022-01",
    endDate: "2024-05",
    logo: FTC,
  },
  {
    id: 3,
    company: "Amaris",
    role: { en: "Senior Consultant", es: "Consultor Senior" },
    taskDescription: {
      en: "I work as a senior technology consultant at Amaris Consulting, delivering innovative solutions that bring value to our clients’ businesses. I have experience in both Front-end and Back-end development, easily adapting to the required technology stack and collaborating in Agile teams.",
      es: "Trabajo como consultor tecnológico senior en Amaris Consulting, entregando soluciones innovadoras que aportan valor al negocio de nuestros clientes. Tengo experiencia en desarrollo Front-end y Back-end, adaptándome con facilidad al stack tecnológico requerido y colaborando en equipos ágiles.",
    },
    technologies: [
      TypeScript,
      ReactLogo,
      Angular,
      Sass,
      NestJS,
      PostgreSQL,
      MongoDB,
      Gcp,
    ],
    startDate: "2024-05",
    endDate: null,
    logo: Amaris,
  },
];
