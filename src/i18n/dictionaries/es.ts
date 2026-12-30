import type { Dictionary } from "./en";

export const es: Dictionary = {
  meta: {
    title: "Rolack Dev | Víctor Rolack, Desarrollador Full Stack Senior",
    description:
      "Portafolio de Víctor Rolack, Desarrollador Full Stack Senior: experiencia, proyectos y contacto.",
  },
  nav: {
    home: "Inicio",
    experience: "Experiencia",
    portfolio: "Portafolio",
    contact: "Contacto",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    logoAlt: "Logo de Rolack Dev",
  },
  languageSwitcher: {
    label: "Idioma",
  },
  home: {
    welcome: "Bienvenidos",
    resume: "Mi CV",
  },
  stack: {
    title: "MI STACK",
    frontend: "Front-end",
    backend: "Back-end",
    tools: "Herramientas",
  },
  experience: {
    title: "Experiencia",
    timelineLabel: "Experiencia laboral",
    rolesAt: (company) => `Cargos en ${company}`,
    logoAlt: (company) => `Logo de ${company}`,
    showDetails: "Ver detalles",
    hideDetails: "Ocultar detalles",
    current: "presente",
    card: {
      position: "Cargo",
      jobDescription: "Descripción",
      startedIn: "Inicio",
      endedIn: "Término",
      technologies: "Tecnologías usadas",
    },
  },
  portfolio: {
    title: "Portafolio",
    filters: {
      all: "Todos",
      frontend: "Front-end",
      backend: "Back-end",
      others: "Otros",
    },
    deployedSite: "ver sitio",
    sourceCode: "Ver código fuente",
    imageAlt: (project) => `Captura de ${project}`,
    caseStudy: {
      eyebrow: "Caso de estudio",
      challenge: "El desafío",
      approach: "Lo que hice",
      outcome: "El resultado",
      technologies: "Tecnologías",
    },
  },
  contact: {
    heading: "¿Tienes un proyecto en mente?",
    title: "Contáctame",
    labels: {
      name: "Nombre",
      email: "Correo",
      message: "Mensaje",
    },
    placeholders: {
      name: "Juan",
      email: "ejemplo@ejemplo.com",
      message: "Hola, soy ...",
    },
    send: "Enviar",
    sent: "Mensaje enviado con éxito",
    failed: "Ocurrió un error",
    unexpectedError: "Error inesperado",
    errors: {
      nameRequired: "El nombre es obligatorio",
      nameInvalid: "El nombre solo acepta letras y espacios",
      nameTooLong: (max) => `El nombre no puede superar los ${max} caracteres`,
      emailRequired: "El correo es obligatorio",
      emailInvalid: "Escribe un correo válido",
      messageRequired: "El mensaje es obligatorio",
      messageTooLong: (max) =>
        `El mensaje no puede superar los ${max} caracteres`,
    },
  },
};
