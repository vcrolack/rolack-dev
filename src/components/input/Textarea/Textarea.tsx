import React from "react";
import { cx } from "@/utils/cx";
import styles from "../Field.module.css";

interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  labelText: string;
  isRequired: boolean;
  name: string;
  error?: string | null;
}

export const Textarea: React.FC<TextareaProps> = ({
  labelText,
  rows,
  name,
  onChange,
  onBlur,
  isRequired,
  value,
  placeholder,
  error,
}) => {
  const errorId = `${name}-error`;

  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor={name}>
        {labelText}
      </label>
      <textarea
        id={name}
        className={cx(styles.textarea, error && styles.invalid)}
        placeholder={placeholder}
        name={name}
        rows={rows}
        onChange={onChange}
        onBlur={onBlur}
        value={value}
        required={isRequired}
        aria-invalid={!!error}
        aria-describedby={error ? errorId : undefined}
      ></textarea>
      {error && (
        <p id={errorId} className={styles.error}>
          {error}
        </p>
      )}
    </div>
  );
};
