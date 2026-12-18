"use client";

import {
  type FocusEvent,
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";

type SelectValue = string | number;

type ListPlacement = {
  left: number;
  width: number;
  maxHeight: string;
  top?: number;
  bottom?: number;
};

type SelectProps<T extends SelectValue> = {
  label: string;
  options: readonly { label: string; value: T }[];
  value: T;
  onChange: (value: T) => void;
  onBlur?: () => void;
  name?: string;
  disabled?: boolean;
};

export default function Select<T extends SelectValue>({
  label,
  options,
  value,
  onChange,
  onBlur,
  name,
  disabled,
}: SelectProps<T>) {
  const id = useId();
  const listId = `${id}-options`;

  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const [open, setOpen] = useState(false);
  const [placement, setPlacement] = useState<ListPlacement>();

  const selectedOption = useMemo(
    () => options.find((option) => option.value === value),
    [options, value],
  );

  const isDisabled = disabled || options.length === 0;
  const isOpen = !isDisabled && open;
  const listWidth = placement?.width;

  const attachList = useCallback((list: HTMLUListElement | null) => {
    listRef.current = list;
    list?.showPopover?.();
  }, []);

  const updatePlacement = useCallback(() => {
    const trigger = triggerRef.current;
    const list = listRef.current;
    if (!trigger || !list) return;

    const bounds = trigger.getBoundingClientRect();
    const viewportHeight = document.documentElement.clientHeight;
    const offset = 4;
    const margin = 8;
    const spaceBelow = viewportHeight - bounds.bottom - offset - margin;
    const spaceAbove = bounds.top - offset - margin;
    const openAbove =
      listWidth === bounds.width &&
      list.scrollHeight > spaceBelow &&
      spaceAbove > spaceBelow;
    const availableSpace = openAbove ? spaceAbove : spaceBelow;
    const nextPlacement: ListPlacement = {
      left: bounds.left,
      width: bounds.width,
      maxHeight: `min(15rem, ${Math.max(availableSpace, 0)}px)`,
      top: openAbove ? undefined : bounds.bottom + offset,
      bottom: openAbove ? viewportHeight - bounds.top + offset : undefined,
    };

    setPlacement((current) =>
      current?.left === nextPlacement.left &&
      current.width === nextPlacement.width &&
      current.maxHeight === nextPlacement.maxHeight &&
      current.top === nextPlacement.top &&
      current.bottom === nextPlacement.bottom
        ? current
        : nextPlacement,
    );
  }, [listWidth]);

  useLayoutEffect(() => {
    if (isOpen) updatePlacement();
  }, [isOpen, updatePlacement]);

  useEffect(() => {
    if (!isOpen) return;

    function closeOnOutsideClick(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !containerRef.current?.contains(event.target)
      ) {
        setOpen(false);
      }
    }

    document.addEventListener("pointerdown", closeOnOutsideClick);
    window.addEventListener("resize", updatePlacement);
    window.addEventListener("scroll", updatePlacement, true);

    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      window.removeEventListener("resize", updatePlacement);
      window.removeEventListener("scroll", updatePlacement, true);
    };
  }, [isOpen, updatePlacement]);

  function handleBlur(event: FocusEvent<HTMLButtonElement>) {
    if (containerRef.current?.contains(event.relatedTarget)) return;
    setOpen(false);
    onBlur?.();
  }

  return (
    <div
      ref={containerRef}
      className="flex min-w-0 flex-col gap-2 text-(--primary-color)"
    >
      <label id={`${id}-label`} htmlFor={id} className="text-[0.875rem]">
        {label}
      </label>
      <button
        ref={triggerRef}
        id={id}
        type="button"
        aria-labelledby={`${id}-label`}
        aria-describedby={`${id}-value`}
        aria-expanded={isOpen}
        aria-controls={isOpen ? listId : undefined}
        disabled={isDisabled}
        className="flex h-10.5 w-full cursor-pointer items-center justify-between gap-2 rounded-sm border border-(--text-input-border) bg-(--background-color) px-3 text-left outline-none focus-visible:ring-2 focus-visible:ring-(--text-input-focus) disabled:cursor-not-allowed disabled:opacity-50"
        onClick={() => setOpen((current) => !current)}
        onBlur={handleBlur}
      >
        <span id={`${id}-value`} className="truncate">
          {selectedOption?.label ?? value}
        </span>
        <span
          aria-hidden="true"
          className="size-2 shrink-0 rotate-45 border-r border-b border-current"
        />
      </button>
      {name && (
        <input type="hidden" name={name} value={value} disabled={isDisabled} />
      )}
      {isOpen && (
        <ul
          ref={attachList}
          id={listId}
          popover="manual"
          aria-labelledby={`${id}-label`}
          className="fixed inset-auto z-10 m-0 overflow-y-auto rounded-md border border-(--border-color) bg-(--card-background) p-1 text-sm text-(--primary-color) shadow-lg"
          style={placement}
        >
          {options.map((option) => (
            <li key={`${typeof option.value}:${option.value}`}>
              <button
                type="button"
                aria-pressed={option.value === value}
                className="flex w-full cursor-pointer items-center justify-between gap-2 rounded-sm px-2 py-1.5 text-left hover:bg-(--button-secondary-hover) aria-pressed:bg-(--control-selected-background)"
                onBlur={handleBlur}
                onClick={() => {
                  triggerRef.current?.focus();
                  onChange(option.value);
                  setOpen(false);
                }}
              >
                <span>{option.label}</span>
                {option.value === value && (
                  <span
                    aria-hidden="true"
                    className="text-(--secondary-color-light)"
                  >
                    ✓
                  </span>
                )}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
