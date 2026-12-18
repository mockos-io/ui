"use client";

import type { Ref, TextareaHTMLAttributes } from "react";
import { InputVariant } from "@/enums/input-variant.enum";

type TextAreaProps = {
  title: string;
  value?: string;
  onChange?: (value: string) => void;
  name?: string;
  variant?: InputVariant;
  inputProps?: TextareaHTMLAttributes<HTMLTextAreaElement> & {
    ref?: Ref<HTMLTextAreaElement>;
  };
  placeholder?: string;
  disabled?: boolean;
  helperText?: string;
  error?: string;
};

export default function TextArea({
  title,
  value,
  onChange,
  name,
  variant = InputVariant.DEFAULT,
  inputProps,
  placeholder,
  disabled,
  helperText,
  error,
}: TextAreaProps) {
  const inputId = name ?? title;
  const backgroundClass =
    variant === InputVariant.PAGE
      ? "bg-(--background-color)"
      : "bg-(--text-input-background)";

  return (
    <label className="flex w-full flex-col gap-2" htmlFor={inputId}>
      <span className="text-(--primary-color) text-[0.875rem]">{title}</span>
      <textarea
        id={inputId}
        name={name}
        value={value}
        placeholder={placeholder}
        disabled={disabled}
        rows={3}
        onChange={(event) => onChange?.(event.target.value)}
        className={`w-full rounded-sm border ${error ? "border-(--error-color)" : "border-(--text-input-border)"} ${backgroundClass} px-4 py-2 text-(--primary-color) outline-none focus:ring-2 focus:ring-(--text-input-focus) disabled:cursor-not-allowed disabled:opacity-50`}
        {...inputProps}
      />
      {helperText && (
        <span className="text-sm text-(--text-input-helper)">{helperText}</span>
      )}
      {error && <span className="text-sm text-(--error-color)">{error}</span>}
    </label>
  );
}
