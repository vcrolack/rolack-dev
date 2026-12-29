import React from "react";
import styles from "./Message.module.css";

interface MessageProps {
  msg: string;
  fontColor: string;
}

export const Message: React.FC<MessageProps> = ({ msg, fontColor }) => {
  return (
    <div className={styles.message} style={{ color: fontColor }}>
      <p dangerouslySetInnerHTML={{ __html: msg }} />
    </div>
  );
};
