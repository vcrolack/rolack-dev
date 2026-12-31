import {
  ayudaPeluda,
  booktracker,
  cesfamBackendHd,
  myCart,
  hdyf,
  rolachin,
} from "../../assets/img";
import {
  FastAPI,
  MySQL,
  NodeJS,
  Python,
  ReactLogo,
  TypeScript,
  DiscordJS,
  Html5,
  Css,
  Bootstrap,
  Tailwind,
  Firebase,
  TanStack,
  Swift,
  Angular,
  Sass,
} from "../../assets/stackLogos";
import type { Localized } from "@/i18n";

export const areas = {
  All: "All",
  Frontend: "Frontend",
  Backend: "Backend",
  Others: "Others",
} as const;

export type AreaKey = keyof typeof areas;

export interface Projects {
  name: string;
  area: AreaKey;
  description: Localized<string>;
  img: string;
  /** Leave out for a private repository: the card then has no source link. */
  githubUrl?: string;
  urlDeployed?: string | undefined;
  stack: string[];
  /** Still being built: the card says so. */
  inProgress?: boolean;
}

export const projects: Projects[] = [
  {
    name: "BookTracker",
    area: areas.Others,
    inProgress: true,
    description: {
      en: "An iOS app to organize your reading, track your reading sessions and see stats about them. It finds books through Google Books, so you don't have to enter everything by hand. The idea is a calm place for your reading, away from ads and invasive subscriptions. Built with SwiftUI and SwiftData.",
      es: "Una app para iOS para organizar tus lecturas, registrar tus sesiones de lectura y ver métricas sobre ellas. Busca los libros en Google Books, así que no tienes que ingresar todo a mano. La idea es tener un lugar tranquilo para tus lecturas, lejos de anuncios y suscripciones invasivas. Construida con SwiftUI y SwiftData.",
    },
    img: booktracker,
    githubUrl: "https://github.com/vcrolack/booktracker",
    stack: [Swift],
  },
  {
    name: "My Cart",
    area: areas.Frontend,
    description: {
      en: "A shopping cart for the supermarket. I built it because I was tired of adding up prices on a calculator with no context of what I was buying. You add each item with its name, quantity and price, and it keeps a running total. If you make the list at home, you can tick off items as they go into the cart. It works in desktop and mobile browsers, and it's a progressive web app (PWA), so you can install it on your phone, where it works best. Built with Angular and TypeScript.",
      es: "Un carrito de compras para el supermercado. Lo hice porque me cansé de ir sumando precios en la calculadora sin contexto de lo que estaba comprando. Agregas cada artículo con su nombre, cantidad y precio, y va sumando el total. Si armas la lista en casa, puedes ir marcando los artículos a medida que los echas al carro. Funciona en el navegador del computador y del celular, y es una app web progresiva (PWA), así que puedes instalarla en tu celular, donde funciona mejor. Construida con Angular y TypeScript.",
    },
    img: myCart,
    githubUrl: "https://github.com/vcrolack/cart-cheap",
    urlDeployed: "https://cart-cheap.netlify.app",
    stack: [Angular, TypeScript, Sass],
  },
  {
    name: "How do you feel?",
    area: areas.Frontend,
    description: {
      en: "It’s a project built with React and TypeScript, styled using Tailwind CSS. Its objective is to track your mood by adding details such as emotions, timestamps, and descriptions about how you’re feeling. The project is also integrated with Firebase for authentication and uses Firestore to store your entries securely.",
      es: "Es un proyecto construido con React y TypeScript, con estilos en Tailwind CSS. Su objetivo es registrar tu estado de ánimo agregando detalles como emociones, fecha y hora, y una descripción de cómo te sientes. Además, está integrado con Firebase para la autenticación y usa Firestore para guardar tus registros de forma segura.",
    },
    img: hdyf,
    githubUrl: "https://github.com/vcrolack/hdyf",
    urlDeployed: "https://hdufeel.netlify.app",
    stack: [ReactLogo, TypeScript, Tailwind, TanStack, Firebase],
  },
  {
    name: "Rolachin",
    area: areas.Others,
    description: {
      en: "It's a project built with TypeScript, Discord.js and Discord Player for a Discord bot. It's a music bot with features like play, skip, queue and others. I use Docker to create a production image.",
      es: "Es un proyecto construido con TypeScript, Discord.js y Discord Player para un bot de Discord. Es un bot de música con funciones como reproducir, saltar, cola de canciones, entre otras. Uso Docker para crear una imagen de producción.",
    },
    img: rolachin,
    githubUrl: "https://github.com/vcrolack/rolachin",
    stack: [TypeScript, NodeJS, DiscordJS],
  },
  {
    name: "Cesfam backend",
    area: areas.Backend,
    description: {
      en: "It's a university project built with FastAPI. It simulates a health center, where you can save information in a MySQL database and query it.",
      es: "Es un proyecto universitario construido con FastAPI. Simula un centro de salud, donde puedes guardar información en una base de datos MySQL y consultarla.",
    },
    img: cesfamBackendHd,
    githubUrl: "https://github.com/vcrolack/farmacia-cesfam-backend",
    stack: [Python, FastAPI, MySQL],
  },
  {
    name: "Adopta un peludo",
    area: areas.Frontend,
    description: {
      en: "It's a project built with HTML, CSS and the Bootstrap 5 framework to practice design. It's a landing page for a pet adoption center, only for dogs and cats.",
      es: "Es un proyecto construido con HTML, CSS y el framework Bootstrap 5 para practicar diseño. Es una landing page para un centro de adopción de mascotas, solo para perros y gatos.",
    },
    img: ayudaPeluda,
    githubUrl: "https://github.com/vcrolack/AyudaPeluda",
    stack: [Html5, Css, Bootstrap],
  },
];
