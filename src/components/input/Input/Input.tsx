import React from "react";
import { cx } from "@/utils/cx";
import styles from "../Field.module.css";

interface InputProps {
  labelText: string;
  type: string;
  name: string;
  isRequired: boolean;
  value: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur: (event: React.FocusEvent<HTMLInputElement>) => void;
  placeholder: string;
  error?: string | null;
}

export const Input: React.FC<InputProps> = ({
  labelText,
  type,
  name,
  isRequired,
  value,
  onChange,
  onBlur,
  placeholder,
  error,
}) => {
  const errorId = `${name}-error`;

  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor={name}>
        {labelText}
      </label>
      <input
        id={name}
        className={cx(styles.input, error && styles.invalid)}
        placeholder={placeholder}
        onChange={onChange}
        onBlur={onBlur}
        required={isRequired}
        name={name}
        type={type}
        value={value}
        aria-invalid={!!error}
        aria-describedby={error ? errorId : undefined}
      />
      {error && (
        <p id={errorId} className={styles.error}>
          {error}
        </p>
      )}
    </div>
  );
};
