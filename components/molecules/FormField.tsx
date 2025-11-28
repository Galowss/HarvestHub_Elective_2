import React from "react";
import { Input } from "../atoms/Input";
import type { FormFieldProps } from "@/interfaces/components";

export function FormField({
  label,
  name,
  type = "text",
  placeholder,
  error,
  helperText,
  required,
  value,
  onChange,
}: FormFieldProps) {
  return (
    <Input
      label={label}
      name={name}
      type={type}
      placeholder={placeholder}
      error={error}
      helperText={helperText}
      required={required}
      value={value}
      onChange={onChange}
    />
  );
}
