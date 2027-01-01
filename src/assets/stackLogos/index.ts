import TypeScript from "./../../assets/stackLogos/TypeScript.svg";
import Sass from "./../../assets/stackLogos/Sass.svg";
import ReactLogo from "./../../assets/stackLogos/ReactLogo.svg";
import Bootstrap from "./../../assets/stackLogos/Bootstrap.svg";
import Python from "./../../assets/stackLogos/Python.svg";
import MySQL from "./../../assets/stackLogos/MySQL.svg";
import SQLServer from "./../../assets/stackLogos/SQLServer.svg";
import NodeJS from "./../../assets/stackLogos/NodeJS.svg";
import Angular from "./../../assets/stackLogos/Angular.svg";
import Redux from "./../../assets/stackLogos/Redux.svg";
import Html5 from "./../../assets/stackLogos/Html5.svg";
import Css from "./../../assets/stackLogos/Css.svg";
import JavaScript from "./../../assets/stackLogos/JavaScript.svg";
import Tailwind from "./../../assets/stackLogos/Tailwind.svg";
import NestJS from "./../../assets/stackLogos/NestJS.svg";
import ExpressJS from "./../../assets/stackLogos/ExpressJS.svg";
import FastAPI from "./../../assets/stackLogos/FastAPI.svg";
import SocketIO from "./../../assets/stackLogos/SocketIO.svg";
import PostgreSQL from "./../../assets/stackLogos/PostgreSQL.svg";
import MongoDB from "./../../assets/stackLogos/MongoDB.svg";
import GraphQL from "./../../assets/stackLogos/GraphQL.svg";
import Docker from "./../../assets/stackLogos/Docker.svg";
import Firebase from "./../../assets/stackLogos/Firebase.svg";
import AWS from "./../../assets/stackLogos/AWS.svg";
import VSCode from "./../../assets/stackLogos/VSCode.svg";
import Postman from "./../../assets/stackLogos/Postman.svg";
import Figma from "./../../assets/stackLogos/Figma.svg";
import Jira from "./../../assets/stackLogos/Jira.svg";
import Git from "./../../assets/stackLogos/Git.svg";
import Zod from "./../../assets/stackLogos/Zod.svg";
import DiscordJS from "./../stackLogos/DiscordJS.svg";
import Gcp from "./../../assets/stackLogos/Gcp.svg";
import TanStack from "./../../assets/stackLogos/TanStack.svg";
import Swift from "./../../assets/stackLogos/Swift.svg";
import Wordpress from "./../../assets/stackLogos/Wordpress.svg";
import Ubuntu from "./../../assets/stackLogos/Ubuntu.svg";
import ClaudeCode from "./../../assets/stackLogos/ClaudeCode.svg";
import GitHubCopilot from "./GitHubCopilot.svg";

export {
  TypeScript,
  Sass,
  ReactLogo,
  Redux,
  Angular,
  Bootstrap,
  Python,
  MySQL,
  SQLServer,
  NodeJS,
  Html5,
  Css,
  JavaScript,
  Tailwind,
  NestJS,
  ExpressJS,
  FastAPI,
  SocketIO,
  PostgreSQL,
  MongoDB,
  GraphQL,
  Docker,
  Firebase,
  AWS,
  VSCode,
  Postman,
  Figma,
  Jira,
  Git,
  Zod,
  DiscordJS,
  Gcp,
  TanStack,
  Swift,
  Wordpress,
  Ubuntu,
  ClaudeCode,
  GitHubCopilot,
};

/** Display name of each logo, for alt text: the data holds only logo URLs. */
const TECH_NAMES = new Map<string, string>([
  [TypeScript, "TypeScript"],
  [Sass, "Sass"],
  [ReactLogo, "React"],
  [Redux, "Redux"],
  [Angular, "Angular"],
  [Bootstrap, "Bootstrap"],
  [Python, "Python"],
  [MySQL, "MySQL"],
  [SQLServer, "SQL Server"],
  [NodeJS, "Node.js"],
  [Html5, "HTML5"],
  [Css, "CSS"],
  [JavaScript, "JavaScript"],
  [Tailwind, "Tailwind CSS"],
  [NestJS, "NestJS"],
  [ExpressJS, "Express"],
  [FastAPI, "FastAPI"],
  [SocketIO, "Socket.IO"],
  [PostgreSQL, "PostgreSQL"],
  [MongoDB, "MongoDB"],
  [GraphQL, "GraphQL"],
  [Docker, "Docker"],
  [Firebase, "Firebase"],
  [AWS, "AWS"],
  [VSCode, "Visual Studio Code"],
  [Postman, "Postman"],
  [Figma, "Figma"],
  [Jira, "Jira"],
  [Git, "Git"],
  [Zod, "Zod"],
  [DiscordJS, "discord.js"],
  [Gcp, "Google Cloud"],
  [TanStack, "TanStack"],
  [Swift, "Swift"],
  [Wordpress, "WordPress"],
  [Ubuntu, "Ubuntu"],
  [ClaudeCode, "ClaudeCode"],
  [GitHubCopilot, "GitHubCopilot"],
]);

/** Name of the technology a logo URL shows, such as "React". */
export const techName = (logo: string) => TECH_NAMES.get(logo) ?? "";
