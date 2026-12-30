import type { Localized } from "@/i18n";

export interface CaseStudy {
  title: string;
  context: string;
  summary: string;
  challenge: string;
  approach: string[];
  outcome: string[];
}

/** Technologies of the case study: names, the same in every language. */
export const CASE_STUDY_TAGS = [
  "Vite",
  "Single SPA",
  "TypeScript",
  "Angular",
  "NestJS",
  "Facade",
  "Strategy",
];

/**
 * The microfrontends work at Amaris, told as problem, decisions and result.
 * The client stays unnamed.
 */
export const CASE_STUDY: Localized<CaseStudy> = {
  en: {
    title: "From a single frontend to independent microfrontends",
    context: "Amaris Consulting · Confidential client",
    summary:
      "How I took a microfrontends architecture from a first spike to the technical standard that several teams and countries build on.",
    challenge:
      "Several teams were building on the same frontend, so their work and their releases depended on one another. The business needed each team to develop and ship its part of the UI on its own, and later to share code between business contexts in different countries without coupling them.",
    approach: [
      "Ran the spike and the proof of concept that validated microfrontends for the business.",
      "Built the initial implementation with Vite and Single SPA, orchestrating several decoupled applications.",
      "Defined the technical guidelines of the ecosystem and kept them in place day to day.",
      "Designed a Cross-Country architecture with the Facade and Strategy patterns, so business contexts share code in a clean, decoupled way.",
      "Helped other teams solve complex issues and explained the architecture, so they adopted the stack in a unified way.",
    ],
    outcome: [
      "The UI is split into independent applications that each team develops and deploys on its own.",
      "Business contexts in different countries share code without coupling, under one set of guidelines.",
      "Teams gained autonomy and work more efficiently across the organization.",
    ],
  },
  es: {
    title: "De un único frontend a microfrontends independientes",
    context: "Amaris Consulting · Cliente confidencial",
    summary:
      "Cómo llevé una arquitectura de microfrontends desde un primer spike hasta el estándar técnico sobre el que construyen varios equipos y países.",
    challenge:
      "Varios equipos construían sobre el mismo frontend, así que su trabajo y sus despliegues dependían unos de otros. El negocio necesitaba que cada equipo desarrollara y publicara su parte de la UI de forma independiente y, más adelante, compartir código entre contextos de negocio de distintos países sin acoplarlos.",
    approach: [
      "Realicé el spike y la prueba de concepto que validaron los microfrontends para el negocio.",
      "Construí la implementación inicial con Vite y Single SPA, orquestando varias aplicaciones desacopladas.",
      "Definí los lineamientos técnicos del ecosistema y velé por que se cumplieran en el día a día.",
      "Diseñé una arquitectura Cross-Country con los patrones Facade y Strategy, para que los contextos de negocio compartan código de forma limpia y desacoplada.",
      "Apoyé a otros equipos en problemas técnicos complejos y expliqué la arquitectura, para que adoptaran el stack de forma unificada.",
    ],
    outcome: [
      "La UI quedó dividida en aplicaciones independientes que cada equipo desarrolla y despliega por su cuenta.",
      "Los contextos de negocio de distintos países comparten código sin acoplarse, bajo un mismo conjunto de lineamientos.",
      "Los equipos ganaron autonomía y trabajan con mayor eficiencia entre sí.",
    ],
  },
};
