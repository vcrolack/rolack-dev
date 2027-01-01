import {
  ClaudeCode,
  Figma,
  Git,
  GitHubCopilot,
  Jira,
  Postman,
  VSCode,
} from "../../../assets/stackLogos";
import { StackLogo } from "@components/";
import { useI18n } from "@/i18n";
import styles from "./Technologies.module.css";

export const Tools = () => {
  const { t } = useI18n();
  const stack = [
    { logo: VSCode, page: "https://code.visualstudio.com/" },
    { logo: Postman, page: "https://www.postman.com/" },
    { logo: Figma, page: "https://www.figma.com/" },
    { logo: Jira, page: "https://www.atlassian.com/software/jira" },
    { logo: Git, page: "https://git-scm.com/" },
    {logo: ClaudeCode, page: "https://claude.com/es/product/claude-code" },
    { logo: GitHubCopilot, page: "https://github.com/features/copilot"},
  ];

  return (
    <>
      <h2>{t.stack.tools}</h2>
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
