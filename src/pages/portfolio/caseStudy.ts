import type { Localized } from "@/i18n";

export interface CaseStudy {
  title: string;
  context: string;
  summary: string;
  challenge: string;
  approach: string[];
  outcome: string[];
}

export interface CaseStudyEntry {
  /** Unique: it names the title's id. */
  id: string;
  /** Technologies of the case study: names, the same in every language. */
  tags: string[];
  content: Localized<CaseStudy>;
}

/**
 * The case studies at the top of the portfolio, told as problem, decisions
 * and result. Each one tells a single role. The client stays unnamed.
 */
export const CASE_STUDIES: CaseStudyEntry[] = [
  {
    // Amaris, Experienced Consultant
    id: "cross-country",
    tags: [
      "Angular",
      "Web Components",
      "Microfrontends",
      "TypeScript",
      "Strategy",
      "Facade",
    ],
    content: {
      en: {
        title: "One microfrontend, several countries",
        context: "Amaris Consulting · Confidential client",
        summary:
          "How I designed a microfrontend that serves Chile and Peru without country checks scattered through the code, so a change in one country doesn't break the other.",
        challenge:
          "An Angular microfrontend, built as web components, had to be shared between Chile and Peru. Without an internal architecture it would fill up with if country is Chile, else if country is Peru: fragile code, where changing Chile means hunting down every Chile branch, and adding a country means touching all of them.",
        approach: [
          "Designed the architecture and defended it before the tech lead and the architect.",
          "Split the UI into smart and dumb components: the dumb ones only render data, so the UI doesn't know which country it's in.",
          "Used the Strategy pattern to switch the business logic by country. A transfer works the same everywhere at a high level, money from account A to account B, so the smart component only calls executeTransfer and the strategy picks the right country.",
          "Put a Facade in front of each country's services. Most methods repeat across countries, some are country-specific, and the strategy only sees one simple interface.",
        ],
        outcome: [
          "Changing Chile doesn't break Peru, and vice versa.",
          "Adding a country means creating its own services folder and its facade, then checking the UI adapts. No hidden ifs.",
          "Peru, the first country, took 5 to 6 months to build. Chile, on the same architecture, took about 4 sprints.",
        ],
      },
      es: {
        title: "Un microfrontend, varios países",
        context: "Amaris Consulting · Cliente confidencial",
        summary:
          "Cómo diseñé un microfrontend que sirve a Chile y Perú sin validaciones de país repartidas por el código, para que un cambio en un país no rompa al otro.",
        challenge:
          "Un microfrontend en Angular, construido con web components, debía compartirse entre Chile y Perú. Sin una arquitectura interna se llenaría de if país es Chile, else if país es Perú: código frágil, donde cambiar Chile obliga a buscar cada rama de Chile, y agregar un país obliga a tocarlas todas.",
        approach: [
          "Diseñé la arquitectura y la defendí ante el tech lead y el arquitecto.",
          "Separé la UI en componentes smart y dumb: los dumb solo pintan datos, así que la UI no sabe en qué país está.",
          "Usé el patrón Strategy para cambiar la lógica de negocio según el país. A alto nivel una transferencia funciona igual en todos, dinero de una cuenta A a una B, así que el componente smart solo llama a executeTransfer y la estrategia elige el país correcto.",
          "Puse una fachada (patrón Facade) delante de los servicios de cada país. La mayoría de los métodos se repiten entre países, algunos son propios de cada uno, y la estrategia solo ve una interfaz simple.",
        ],
        outcome: [
          "Modificar Chile no rompe Perú, ni al revés.",
          "Agregar un país es crear su propia carpeta de servicios y su fachada, y validar que la UI se adapte. Sin ifs escondidos.",
          "Perú, el primer país, tomó entre 5 y 6 meses en construirse. Chile, sobre la misma arquitectura, tomó unos 4 sprints.",
        ],
      },
    },
  },
  {
    // Amaris, Consultant
    id: "microfrontends",
    tags: [
      "Vite",
      "Microfrontends",
      "Single SPA",
      "TypeScript",
      "React",
      "NestJS",
    ],
    content: {
      en: {
        title: "From a single frontend to independent microfrontends",
        context: "Amaris Consulting · Confidential client",
        summary:
          "How I took a microfrontends architecture from a first spike to the technical standard that several teams build on.",
        challenge:
          "Several teams were building on the same frontend, so their work and their releases depended on one another. The business needed each team to develop and ship its part of the UI on its own.",
        approach: [
          "Ran the spike and the proof of concept that validated microfrontends for the business.",
          "Built the initial implementation with Vite and Single SPA, orchestrating several decoupled applications.",
          "Defined the technical guidelines of the ecosystem and kept them in place day to day.",
          "Helped other teams solve complex issues and explained the architecture, so they adopted the stack in a unified way.",
        ],
        outcome: [
          "The UI is split into independent applications that each team develops and deploys on its own.",
          "Teams gained autonomy and work more efficiently across the organization.",
        ],
      },
      es: {
        title: "De un único frontend a microfrontends independientes",
        context: "Amaris Consulting · Cliente confidencial",
        summary:
          "Cómo llevé una arquitectura de microfrontends desde un primer spike hasta el estándar técnico sobre el que construyen varios equipos.",
        challenge:
          "Varios equipos construían sobre el mismo frontend, así que su trabajo y sus despliegues dependían unos de otros. El negocio necesitaba que cada equipo desarrollara y publicara su parte de la UI de forma independiente.",
        approach: [
          "Realicé el spike y la prueba de concepto que validaron los microfrontends para el negocio.",
          "Construí la implementación inicial con Vite y Single SPA, orquestando varias aplicaciones desacopladas.",
          "Definí los lineamientos técnicos del ecosistema y velé por que se cumplieran en el día a día.",
          "Apoyé a otros equipos en problemas técnicos complejos y expliqué la arquitectura, para que adoptaran el stack de forma unificada.",
        ],
        outcome: [
          "La UI quedó dividida en aplicaciones independientes que cada equipo desarrolla y despliega por su cuenta.",
          "Los equipos ganaron autonomía y trabajan con mayor eficiencia entre sí.",
        ],
      },
    },
  },
];
