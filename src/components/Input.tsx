import React from "react";
import styles from "./Field.module.css";

interface InputProps {
  labelText: string;
  type: string;
  name: string;
  isRequired: boolean;
  value: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur: (event: React.FocusEvent<HTMLElement>) => void;
  placeholder: string;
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
}) => {
  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor="">
        {labelText}
      </label>
      <input
        className={styles.input}
        placeholder={placeholder}
        onChange={onChange}
        onBlur={onBlur}
        required={isRequired}
        name={name}
        type={type}
        value={value}
      />
    </div>
  );
};
