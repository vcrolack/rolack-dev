import { Amaris, FTC, Tyne } from "../../../assets/img";
import {
  Angular,
  Docker,
  FastAPI,
  Gcp,
  Git,
  JavaScript,
  Jira,
  MongoDB,
  NestJS,
  NodeJS,
  PostgreSQL,
  ReactLogo,
  Redux,
  Sass,
  TanStack,
  TypeScript,
  Ubuntu,
  Wordpress,
} from "../../../assets/stackLogos";
import type { Localized } from "@/i18n";
import { CompanyExperience } from "../../../interfaces/company-experience";

const REMOTE_LATAM: Localized<string> = {
  en: "Remote / LATAM",
  es: "Remoto / LATAM",
};

export const EXPERIENCE: CompanyExperience[] = [
  {
    id: "amaris",
    company: "Amaris Consulting",
    website: "https://amaris.com/",
    logoUrl: Amaris,
    location: REMOTE_LATAM,
    roles: [
      {
        id: "amaris-senior",
        title: { en: "Senior Consultant", es: "Consultor Senior" },
        start: "2026-06",
        description: {
          en: [
            "As a Senior Consultant, my focus evolved toward the consolidation, maintenance, and scalability of technical solutions, acting as a technical point of contact within the client’s ecosystem, particularly in Frontend development.",
          ],
          es: [
            "Como Consultor Senior, mi foco evolucionó hacia la consolidación, el mantenimiento y la escalabilidad de soluciones técnicas, actuando como referente técnico dentro del ecosistema del cliente, particularmente en el desarrollo Frontend.",
          ],
        },
        stack: [Angular, NestJS, TypeScript, Sass],
      },
      {
        id: "amaris-experienced",
        title: { en: "Experienced Consultant", es: "Consultor Experimentado" },
        start: "2025-06",
        end: "2026-06",
        description: {
          en: [
            "As an Experienced Consultant, my focus evolved toward the consolidation, maintenance, and scalability of technical solutions, acting as a technical point of contact within the client’s ecosystem, particularly in Frontend development.",
            <h3 key="responsibilities">Responsibilities & Impact:</h3>,
            <>
              <strong>Architectural Evolution & Implementation:</strong>{" "}
              Responsible for defining and establishing technical guidelines
              within the existing Microfrontends ecosystem. I designed and
              implemented software design patterns (such as the Facade Pattern
              and Strategy Pattern) to enable a Cross-Country architecture,
              allowing multiple business contexts to share code in a clean,
              decoupled, and efficient manner while ensuring these guidelines
              are maintained day-to-day.
            </>,
            <>
              <strong>Code Quality & Resilience:</strong> Ensuring application
              robustness through the rigorous application of design patterns,
              modularity, and mature error handling, guaranteeing that the
              software is highly testable and maintainable in the long run.
            </>,
            <>
              <strong>Technical Enabler & Support:</strong> Actively assisting
              other development teams in resolving complex technical issues and
              explaining the system architecture at a high level, facilitating
              a smooth and unified adoption of the tech stack.
            </>,
            <>
              <strong>Key Technologies:</strong> NestJS, TypeScript, Angular,
              Microfrontends Architecture, Design Patterns (Facade, Strategy),
              Clean Code.
            </>,
          ],
          es: [
            "Como Consultor Experimentado, mi foco evolucionó hacia la consolidación, el mantenimiento y la escalabilidad de soluciones técnicas, actuando como referente técnico dentro del ecosistema del cliente, particularmente en el desarrollo Frontend.",
            <h3 key="responsibilities">Responsabilidades e impacto:</h3>,
            <>
              <strong>Evolución e implementación arquitectónica:</strong>{" "}
              Responsable de definir y establecer lineamientos técnicos dentro
              del ecosistema de Microfrontends existente. Diseñé e implementé
              patrones de diseño de software (como Facade y Strategy) para
              habilitar una arquitectura Cross-Country, permitiendo que
              múltiples contextos de negocio compartan código de forma limpia,
              desacoplada y eficiente, y velando por que estos lineamientos se
              mantengan en el día a día.
            </>,
            <>
              <strong>Calidad de código y resiliencia:</strong> Asegurar la
              robustez de las aplicaciones mediante la aplicación rigurosa de
              patrones de diseño, modularidad y un manejo de errores maduro,
              garantizando que el software sea altamente testeable y mantenible
              en el largo plazo.
            </>,
            <>
              <strong>Habilitador técnico y soporte:</strong> Apoyar
              activamente a otros equipos de desarrollo en la resolución de
              problemas técnicos complejos y explicar la arquitectura del
              sistema a alto nivel, facilitando una adopción fluida y unificada
              del stack tecnológico.
            </>,
            <>
              <strong>Tecnologías clave:</strong> NestJS, TypeScript, Angular,
              arquitectura de Microfrontends, patrones de diseño (Facade,
              Strategy), Clean Code.
            </>,
          ],
        },
        stack: [Angular, NestJS, TypeScript, Sass],
      },
      {
        id: "amaris-consultant",
        title: { en: "Consultant", es: "Consultor" },
        start: "2024-05",
        end: "2025-06",
        description: {
          en: [
            "I work as a technology consultant at Amaris Consulting, delivering innovative solutions that bring value to our clients’ businesses. I have experience in both Front-end and Back-end development, easily adapting to the required technology stack and collaborating in Agile teams.",
            "A notable achievement has been driving the implementation of a microfrontends-based approach. I conducted the spike, the proof of concept (PoC), and the initial implementation, using cutting-edge technologies like Vite and Single SPA to orchestrate multiple decoupled applications. This allowed the business to split its UI into independent applications, enabling teams to develop and deploy their own front-end solutions efficiently while promoting independence and agility.",
          ],
          es: [
            "Trabajo como consultor tecnológico en Amaris Consulting, entregando soluciones innovadoras que aportan valor al negocio de nuestros clientes. Tengo experiencia en desarrollo Front-end y Back-end, adaptándome con facilidad al stack tecnológico requerido y colaborando en equipos ágiles.",
            "Un logro destacado ha sido impulsar la implementación de un enfoque basado en microfrontends. Realicé el spike, la prueba de concepto (PoC) y la implementación inicial, usando tecnologías de vanguardia como Vite y Single SPA para orquestar múltiples aplicaciones desacopladas. Esto permitió al negocio dividir su UI en aplicaciones independientes, de modo que cada equipo pudiera desarrollar y desplegar sus propias soluciones front-end de forma eficiente, promoviendo la autonomía y la agilidad.",
          ],
        },
        stack: [
          ReactLogo,
          NestJS,
          NodeJS,
          Sass,
          Redux,
          TypeScript,
          Angular,
          TanStack,
          PostgreSQL,
          MongoDB,
          Docker,
          Git,
          Jira,
        ],
      },
    ],
  },
  {
    id: "falabella",
    company: "Falabella Tecnología Corporativa",
    logoUrl: FTC,
    website: "https://investors.grupofalabella.com/",
    location: REMOTE_LATAM,
    roles: [
      {
        id: "associated-engineer",
        title: {
          en: "Associated Software Engineer",
          es: "Ingeniero de Software Asociado",
        },
        start: "2022-08",
        end: "2024-05",
        description: {
          en: [
            "I work as part of a team governed by the Agile methodology, striving to enhance our sellers’ experience through code. I have undertaken both support and development tasks, highlighting the migration of a static website built with legacy technologies, such as jQuery, to React.",
          ],
          es: [
            "Trabajo como parte de un equipo regido por la metodología ágil, buscando mejorar la experiencia de nuestros vendedores a través del código. He realizado tareas tanto de soporte como de desarrollo, entre las que destaca la migración de un sitio web estático construido con tecnologías legacy, como jQuery, a React.",
          ],
        },
        stack: [Gcp, ReactLogo, NodeJS, JavaScript, Docker, Git, Jira],
      },
      {
        id: "trainee",
        title: { en: "Trainee IT", es: "Trainee TI" },
        start: "2022-04",
        end: "2022-08",
        description: { en: [], es: [] },
        stack: [ReactLogo, Sass, JavaScript, NodeJS],
      },
      {
        id: "intern",
        title: {
          en: "Software Developer Intern",
          es: "Practicante de Desarrollo de Software",
        },
        start: "2022-01",
        end: "2022-03",
        description: {
          en: [
            "I worked alongside a development team following the Agile methodology on the frontend of a support web application for Sodimac. I used HTML, CSS, JavaScript with its React library, and the Sass preprocessor. I developed using Visual Studio Code in a test environment where all the team’s Merge Requests were applied. Additionally, I used Postman to verify and test various endpoints from which I retrieved or sent information.",
          ],
          es: [
            "Trabajé junto a un equipo de desarrollo bajo la metodología ágil en el frontend de una aplicación web de soporte para Sodimac. Utilicé HTML, CSS, JavaScript con su librería React y el preprocesador Sass. Desarrollé con Visual Studio Code en un ambiente de pruebas donde se aplicaban todos los Merge Requests del equipo. Además, utilicé Postman para verificar y probar distintos endpoints desde los cuales obtenía o enviaba información.",
          ],
        },
        stack: [ReactLogo, JavaScript, Sass, Git, Jira, NodeJS],
      },
    ],
  },
  {
    id: "tyne",
    company: "Tyne",
    logoUrl: Tyne,
    website: "https://tyne.cl/",
    location: REMOTE_LATAM,
    roles: [
      {
        id: "software-developer",
        title: { en: "Software Developer", es: "Desarrollador de Software" },
        start: "2022-03",
        end: "2022-05",
        description: {
          en: [
            "I had the opportunity to work at an early-stage startup, contributing to the development of a web application built with Angular, FastAPI, and PostgreSQL, currently deployed on Heroku. Agile methodology is followed to achieve tasks and objectives. It was a great experience to enhance my technical skills and learn how a startup operates with an amazing value proposition.",
          ],
          es: [
            "Tuve la oportunidad de trabajar en una startup en etapa temprana, contribuyendo al desarrollo de una aplicación web construida con Angular, FastAPI y PostgreSQL, actualmente desplegada en Heroku. Se sigue la metodología ágil para cumplir tareas y objetivos. Fue una gran experiencia para potenciar mis habilidades técnicas y aprender cómo opera una startup con una propuesta de valor increíble.",
          ],
        },
        stack: [
          Angular,
          FastAPI,
          PostgreSQL,
          Docker,
          Git,
          Jira,
          TypeScript,
          Sass,
          NodeJS,
        ],
      },
    ],
  },
  {
    id: "freelance",
    company: "Freelance",
    logoUrl: "",
    website: "https://www.linkedin.com/in/rolack-victor/",
    location: REMOTE_LATAM,
    roles: [
      {
        id: "freelance-developer",
        title: { en: "Freelance Developer", es: "Desarrollador Freelance" },
        start: "2020-01",
        end: "2022-03",
        description: {
          en: [
            "I developed websites in WordPress for small businesses and non-profit organizations, such as Climant (a climate control SME) and Iglesia Bautista Eben Ezer (Eben Ezer Baptist Church).",
          ],
          es: [
            "Desarrollé sitios web en WordPress para pequeñas empresas y organizaciones sin fines de lucro, como Climant (una pyme de climatización) y la Iglesia Bautista Eben Ezer.",
          ],
        },
        stack: [Wordpress, Ubuntu],
      },
    ],
  },
];
