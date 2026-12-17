"use client";

import Image from "next/image";
import {
  type ReactNode,
  type RefObject,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";

type MenuItem = {
  id: string;
  label: string;
  iconSrc?: string;
  color?: string;
  title?: string;
  disabled?: boolean;
  opensDialog?: boolean;
  onSelect: () => void;
};

type MenuProps = {
  triggerLabel: string;
  trigger: ReactNode;
  triggerRef?: RefObject<HTMLButtonElement | null>;
  items: MenuItem[];
};

export default function Menu({
  triggerLabel,
  trigger,
  triggerRef,
  items,
}: MenuProps) {
  const menuId = useId();

  const [isOpen, setIsOpen] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const localTriggerRef = useRef<HTMLButtonElement>(null);

  const buttonRef = triggerRef ?? localTriggerRef;

  useEffect(() => {
    if (!isOpen) return;

    function closeOnOutsideClick(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !containerRef.current?.contains(event.target)
      ) {
        setIsOpen(false);
      }
    }

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;

      setIsOpen(false);
      if (containerRef.current?.contains(document.activeElement)) {
        buttonRef.current?.focus();
      }
    }

    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);

    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [buttonRef, isOpen]);

  return (
    <div className="relative shrink-0" ref={containerRef}>
      <button
        ref={buttonRef}
        type="button"
        aria-label={triggerLabel}
        aria-expanded={isOpen}
        aria-controls={menuId}
        className="flex size-7 cursor-pointer items-center justify-center rounded-sm hover:bg-(--background-color-light) focus-visible:outline-2 focus-visible:outline-(--secondary-color-light)"
        onClick={() => setIsOpen((open) => !open)}
      >
        {trigger}
      </button>

      <ul
        id={menuId}
        hidden={!isOpen}
        className="absolute right-0 top-full z-10 mt-1 min-w-32 rounded-md border border-(--border-color) bg-(--card-background) p-1 text-sm text-(--primary-color) shadow-lg"
      >
        {items.map((item) => (
          <li key={item.id}>
            <button
              type="button"
              aria-haspopup={item.opensDialog ? "dialog" : undefined}
              className="flex w-full cursor-pointer items-center gap-2 rounded-sm px-2 py-1.5 hover:bg-(--button-secondary-hover) disabled:cursor-not-allowed disabled:opacity-50"
              disabled={item.disabled}
              style={{ color: item.color }}
              title={item.title}
              onClick={() => {
                setIsOpen(false);
                if (!item.opensDialog) buttonRef.current?.focus();
                item.onSelect();
              }}
            >
              {item.iconSrc &&
                (item.color ? (
                  <span
                    aria-hidden="true"
                    className="size-[18px] shrink-0 bg-current"
                    style={{
                      mask: `url("${item.iconSrc}") center / contain no-repeat`,
                    }}
                  />
                ) : (
                  <Image src={item.iconSrc} alt="" width={18} height={18} />
                ))}
              <span>{item.label}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
