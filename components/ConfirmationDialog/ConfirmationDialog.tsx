"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import Button from "@/components/Button";
import Dialog from "@/components/Dialog";

type ConfirmationDialogVariant = "alert" | "warning" | "default";

const titleColors = {
  alert: "var(--alert-color)",
  warning: "var(--warning-color)",
  default: undefined,
};

const additionalInfoClasses = {
  alert:
    "border-(--alert-color)/20 bg-(--error-background-color)/10 text-(--alert-color)/90",
  warning:
    "border-(--warning-color)/20 bg-(--warning-color)/10 text-(--warning-color)/90",
  default:
    "border-(--border-color) bg-(--background-color) text-(--primary-color-low)",
} satisfies Record<ConfirmationDialogVariant, string>;

type ConfirmationDialogProps = {
  open: boolean;
  title: string;
  message: string;
  additionalInfo?: string;
  variant?: ConfirmationDialogVariant;
  cancelLabel: string;
  confirmLabel: string;
  closeLabel?: string;
  isLoading?: boolean;
  onCancel: () => void;
  onConfirm: () => void;
};

export default function ConfirmationDialog({
  open,
  title,
  message,
  additionalInfo,
  variant = "default",
  cancelLabel,
  confirmLabel,
  closeLabel,
  isLoading = false,
  onCancel,
  onConfirm,
}: ConfirmationDialogProps) {
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) contentRef.current?.focus();
  }, [open]);

  function closeDialog() {
    if (!isLoading) onCancel();
  }

  return (
    <Dialog
      open={open}
      onClose={closeDialog}
      title={title}
      titleColor={titleColors[variant]}
      titleIcon={
        variant === "alert" ? (
          <Image
            className="shrink-0"
            src="/warning.svg"
            alt=""
            width={22}
            height={22}
          />
        ) : undefined
      }
      closeLabel={closeLabel}
    >
      <div
        ref={contentRef}
        tabIndex={-1}
        className="w-110 max-w-[calc(100vw-2rem)]"
      >
        <div className="flex flex-col gap-6 space-y-2 p-6 text-(--primary-color-low)">
          <p className="wrap-anywhere text-[1rem]">{message}</p>
          {additionalInfo && (
            <div
              className={`flex w-full gap-2 rounded-sm border p-2 ${additionalInfoClasses[variant]}`}
            >
              {variant === "alert" && (
                <Image
                  className="shrink-0"
                  src="/warning.svg"
                  alt=""
                  width={18}
                  height={18}
                />
              )}
              <p className="wrap-anywhere text-[14px]">{additionalInfo}</p>
            </div>
          )}
        </div>
        <div className="flex justify-end gap-3 border-t border-(--border-color) px-6 py-4">
          <Button variant="ghost" onClick={closeDialog} disabled={isLoading}>
            {cancelLabel}
          </Button>
          <Button
            variant={variant === "default" ? "primary-light" : variant}
            onClick={onConfirm}
            disabled={isLoading}
          >
            {confirmLabel}
          </Button>
        </div>
      </div>
    </Dialog>
  );
}
