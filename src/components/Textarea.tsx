import React from "react";
import styles from "./Field.module.css";

interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  labelText: string;
  isRequired: boolean;
}

export const Textarea: React.FC<TextareaProps> = ({
  labelText,
  rows,
  cols,
  name,
  onChange,
  onBlur,
  isRequired,
  value,
  placeholder,
}) => {
  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor="">
        {labelText}
      </label>
      <textarea
        className={styles.textarea}
        placeholder={placeholder}
        name={name}
        rows={rows}
        cols={cols}
        onChange={onChange}
        onBlur={onBlur}
        value={value}
        required={isRequired}
      ></textarea>
    </div>
  );
};
