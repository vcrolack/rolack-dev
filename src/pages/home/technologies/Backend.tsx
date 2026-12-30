import {
  Python,
  Django,
  MySQL,
  SQLServer,
  NodeJS,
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
  Gcp,
} from "../../../assets/stackLogos";
import { StackLogo } from "@components/";
import { useI18n } from "@/i18n";
import styles from "./Technologies.module.css";
import { Stack } from "../../../interfaces/stack";

export const Backend = () => {
  const { t } = useI18n();
  const stack: Stack[] = [
    { logo: NodeJS, page: "https://nodejs.org/en/" },
    { logo: ExpressJS, page: "https://expressjs.com/" },
    { logo: NestJS, page: "https://nestjs.com/" },
    { logo: Python, page: "https://www.python.org/" },
    { logo: FastAPI, page: "https://fastapi.tiangolo.com/" },
    { logo: Django, page: "https://www.djangoproject.com/" },
    { logo: MySQL, page: "https://www.mysql.com/" },
    {
      logo: SQLServer,
      page: "https://www.microsoft.com/en-us/sql-server/sql-server-downloads",
    },
    { logo: PostgreSQL, page: "https://www.postgresql.org/" },
    { logo: MongoDB, page: "https://www.mongodb.com/" },
    { logo: AWS, page: "https://aws.amazon.com/es/" },
    { logo: Gcp, page: "https://cloud.google.com/" },
    { logo: Firebase, page: "https://firebase.google.com/?hl=es-419" },
    { logo: GraphQL, page: "https://graphql.org/" },
    { logo: Docker, page: "https://www.docker.com/" },
    { logo: SocketIO, page: "https://socket.io/" },
  ];

  return (
    <>
      <h2>{t.stack.backend}</h2>
      <div className={styles.row}>
        <div className={styles.group}>
          {stack.map((tech, index) => (
            <StackLogo key={index} logo={tech.logo} page={tech.page} />
          ))}
        </div>
      </div>
    </>
  );
};
