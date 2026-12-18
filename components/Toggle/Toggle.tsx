"use client";

import { useId } from "react";

type ToggleValue = string | number | boolean;

type ToggleProps<T extends ToggleValue> = {
  label: string;
  options: readonly { label: string; value: T }[];
  value: T;
  onChange: (value: T) => void;
  onBlur?: () => void;
  name?: string;
  disabled?: boolean;
};

export default function Toggle<T extends ToggleValue>({
  label,
  options,
  value,
  onChange,
  onBlur,
  name,
  disabled,
}: ToggleProps<T>) {
  const groupId = useId();

  return (
    <fieldset
      className="grid auto-cols-fr grid-flow-col gap-1 rounded-md border border-(--border-color) bg-(--background-color) p-1"
      disabled={disabled}
    >
      <legend className="sr-only">{label}</legend>
      {options.map((option) => (
        <label key={`${typeof option.value}:${option.value}`}>
          <input
            type="radio"
            className="peer sr-only"
            name={name ?? groupId}
            value={String(option.value)}
            checked={value === option.value}
            onBlur={onBlur}
            onChange={() => onChange(option.value)}
          />
          <span className="block cursor-pointer rounded-sm px-3 py-2 text-center font-medium text-sm text-(--primary-color-low) transition-colors peer-checked:bg-(--control-selected-background) peer-checked:text-(--primary-color) peer-not-checked:hover:bg-(--button-secondary-hover) peer-focus-visible:outline-2 peer-focus-visible:outline-(--button-focus) peer-disabled:cursor-not-allowed">
            {option.label}
          </span>
        </label>
      ))}
    </fieldset>
  );
}
