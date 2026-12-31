/**
 * English UI strings: the reference dictionary. Its shape defines the
 * Dictionary type, so every other language must provide the same keys.
 * Strings that need a value are functions, so each language can place it.
 */
export const en = {
  /** Head of each page: browser tab, search results and link previews. */
  meta: {
    title: "Rolack Dev | Víctor Rolack, Senior Full Stack Developer",
    description:
      "Portfolio of Víctor Rolack, Senior Full Stack Developer: experience, projects and contact.",
    imageAlt: "Víctor Rolack, Senior Full Stack Developer, on Rolack Dev",
    pages: {
      experience: {
        title: "Experience | Rolack Dev",
        description:
          "Work experience of Víctor Rolack, Senior Full Stack Developer: his roles, what he did in each one and the technologies he used.",
      },
      portfolio: {
        title: "Portfolio | Rolack Dev",
        description:
          "Case study and projects by Víctor Rolack: from a single frontend to independent microfrontends, plus personal projects with their source code.",
      },
      contact: {
        title: "Contact | Rolack Dev",
        description:
          "Get in touch with Víctor Rolack, Senior Full Stack Developer, about job opportunities or projects.",
      },
    },
  },
  nav: {
    home: "Home",
    experience: "Experience",
    portfolio: "Portfolio",
    contact: "Contact",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    logoAlt: "Rolack Dev logo",
  },
  languageSwitcher: {
    label: "Language",
  },
  home: {
    welcome: "Welcome",
    resume: "My resume",
  },
  stack: {
    title: "MY STACK",
    frontend: "Front-end",
    backend: "Back-end",
    tools: "Tools",
  },
  experience: {
    title: "Experience",
    timelineLabel: "Work experience",
    rolesAt: (company: string) => `Roles at ${company}`,
    logoAlt: (company: string) => `${company} logo`,
    showDetails: "Show details",
    hideDetails: "Hide details",
    current: "current",
    carousel: {
      previous: "Previous experience",
      next: "Next experience",
      show: (company: string) => `Show ${company}`,
    },
    card: {
      position: "Position",
      jobDescription: "Job description",
      startedIn: "Started in",
      endedIn: "Ended in",
      technologies: "Technologies used",
    },
  },
  portfolio: {
    title: "Portfolio",
    filtersLabel: "Filter projects by area",
    filters: {
      all: "All",
      frontend: "Front-end",
      backend: "Back-end",
      others: "Others",
    },
    inProgress: "In progress",
    deployedSite: "deployed site",
    sourceCode: "View source code",
    imageAlt: (project: string) => `Screenshot of ${project}`,
    caseStudy: {
      eyebrow: "Case study",
      challenge: "The challenge",
      approach: "What I did",
      outcome: "The outcome",
      technologies: "Technologies",
    },
  },
  contact: {
    heading: "Do you have a project in mind?",
    title: "Contact me",
    labels: {
      name: "Name",
      email: "Email",
      message: "Message",
    },
    placeholders: {
      name: "Josh",
      email: "example@example.com",
      message: "Hi, I'm ...",
    },
    send: "Send",
    sent: "Message sent successfully",
    failed: "An error has occurred",
    unexpectedError: "Unexpected error",
    errors: {
      nameRequired: "Name is required",
      nameInvalid: "Name only accepts letters and spaces",
      nameTooLong: (max: number) => `Name can't be longer than ${max} characters`,
      emailRequired: "Email is required",
      emailInvalid: "Write a valid email",
      messageRequired: "Message is required",
      messageTooLong: (max: number) =>
        `Message can't be longer than ${max} characters`,
    },
  },
};

export type Dictionary = typeof en;
