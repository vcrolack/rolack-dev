import type { Localized } from "@/i18n";

interface Intro {
  /** Comes before the name: "My name is Víctor Rolack". */
  greeting: string;
  role: string;
  paragraphs: string[];
}

/** The resume PDF in each language (served from /public) and its download name. */
export const RESUME: Localized<{ url: string; filename: string }> = {
  en: { url: "/cv-en.pdf", filename: "Victor-Rolack-Resume.pdf" },
  es: { url: "/cv-es.pdf", filename: "Victor-Rolack-CV.pdf" },
};

export const INTRO: Localized<Intro> = {
  en: {
    greeting: "My name is",
    role: "Senior Full Stack Developer",
    paragraphs: [
      "I am a Senior Full Stack Developer with 5 years of experience designing and implementing robust, scalable, and future-proof software solutions. My development philosophy rests on a simple premise: software shouldn't just work today; it must be mature and resilient enough to scale long-term without introducing technical debt.",
      "Throughout my career—navigating the fast-paced environment of startups to the high-stakes demands of major retail corporations—I have honed an approach focused on Clean Architecture, solid design patterns, and the Single Responsibility Principle. I firmly believe that high-quality code is inherently testable, features flawless error handling, and prioritizes long-term maintainability.",
    ],
  },
  es: {
    greeting: "Mi nombre es",
    role: "Desarrollador Full Stack Senior",
    paragraphs: [
      "Soy Desarrollador Full Stack Senior con 5 años de experiencia diseñando e implementando soluciones de software robustas, escalables y preparadas para el futuro. Mi filosofía de desarrollo se basa en una premisa simple: el software no solo debe funcionar hoy; debe ser lo suficientemente maduro y resiliente para escalar a largo plazo sin generar deuda técnica.",
      "A lo largo de mi carrera —desde el ritmo acelerado de las startups hasta las exigentes demandas de grandes corporaciones del retail— he perfeccionado un enfoque centrado en Clean Architecture, patrones de diseño sólidos y el Principio de Responsabilidad Única. Creo firmemente que el código de calidad es, por naturaleza, testeable, maneja los errores de forma impecable y prioriza la mantenibilidad a largo plazo.",
    ],
  },
};
