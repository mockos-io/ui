"use client";

import type { ReactNode } from "react";
import styles from "./Dialog.module.css";

type DialogProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  titleColor?: string;
  titleIcon?: ReactNode;
  children: ReactNode;
  closeLabel?: string;
};

export default function Dialog({
  open,
  onClose,
  title,
  titleColor,
  titleIcon,
  children,
  closeLabel = "Close dialog",
}: DialogProps) {
  if (!open) return null;

  return (
    <div className={styles.backdrop}>
      <button
        className={styles.dismiss}
        type="button"
        onClick={onClose}
        aria-label={closeLabel}
      />
      <section
        className={styles.dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="dialog-title"
      >
        <div className={styles.header}>
          <h2
            className={styles.title}
            id="dialog-title"
            style={{ color: titleColor }}
          >
            {titleIcon}
            {title}
          </h2>
          <button
            className={styles.close}
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
          >
            ×
          </button>
        </div>
        {children}
      </section>
    </div>
  );
}
