"use client";

import { Check, ChevronDown } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { KeyboardKey } from "@/constants/enums";
import { cn } from "@/lib/utils";
import type { SelectOption } from "@/types/content";

const NO_INDEX = -1;

const OPEN_KEYS: string[] = [KeyboardKey.ArrowDown, KeyboardKey.ArrowUp, KeyboardKey.Enter, KeyboardKey.Space];

interface SelectMenuProps<TValue extends string> {
  id: string;
  name: string;
  options: SelectOption<TValue>[];
  placeholder: string;
  defaultValue?: string;
  invalid?: boolean;
  describedBy?: string;
  required?: boolean;
  className: string;
  onValueChange?: (value: string) => void;
}

// Dropdown tự vẽ (thay <select> mặc định). Giá trị gửi form qua input ẩn cùng name.
export function SelectMenu<TValue extends string>({
  id,
  name,
  options,
  placeholder,
  defaultValue = "",
  invalid = false,
  describedBy,
  required,
  className,
  onValueChange,
}: SelectMenuProps<TValue>) {
  const listId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [value, setValue] = useState<string>(defaultValue);
  const [open, setOpen] = useState<boolean>(false);
  const [activeIndex, setActiveIndex] = useState<number>(NO_INDEX);

  const selectedIndex: number = options.findIndex((option) => option.value === value);
  const selected: SelectOption<TValue> | undefined = options[selectedIndex];
  const optionId = (index: number): string => `${listId}-option-${index}`;

  useEffect(() => {
    if (!open) return;
    const closeOnOutside = (event: PointerEvent): void => {
      if (rootRef.current?.contains(event.target as Node)) return;
      setOpen(false);
    };
    document.addEventListener("pointerdown", closeOnOutside);
    return () => document.removeEventListener("pointerdown", closeOnOutside);
  }, [open]);

  useEffect(() => {
    if (!open || activeIndex === NO_INDEX) return;
    listRef.current?.querySelector(`#${CSS.escape(optionId(activeIndex))}`)?.scrollIntoView({ block: "nearest" });
  });

  function openMenu(): void {
    setActiveIndex(selectedIndex === NO_INDEX ? 0 : selectedIndex);
    setOpen(true);
    requestAnimationFrame(() => listRef.current?.focus());
  }

  function closeMenu(): void {
    setOpen(false);
    triggerRef.current?.focus();
  }

  function choose(index: number): void {
    const option = options[index];
    if (!option) return;
    setValue(option.value);
    onValueChange?.(option.value);
    closeMenu();
  }

  function moveTo(index: number): void {
    setActiveIndex(Math.min(Math.max(index, 0), options.length - 1));
  }

  function jumpToLetter(key: string): void {
    const letter = key.toLocaleLowerCase("vi");
    const start = activeIndex + 1;
    const ordered = [...options.slice(start), ...options.slice(0, start)];
    const match = ordered.find((option) => option.label.toLocaleLowerCase("vi").startsWith(letter));
    if (!match) return;
    setActiveIndex(options.indexOf(match));
  }

  function onTriggerKeyDown(event: KeyboardEvent<HTMLButtonElement>): void {
    if (!OPEN_KEYS.includes(event.key)) return;
    event.preventDefault();
    openMenu();
  }

  function onListKeyDown(event: KeyboardEvent<HTMLUListElement>): void {
    const handlers: Partial<Record<string, () => void>> = {
      [KeyboardKey.ArrowDown]: () => moveTo(activeIndex + 1),
      [KeyboardKey.ArrowUp]: () => moveTo(activeIndex - 1),
      [KeyboardKey.Home]: () => moveTo(0),
      [KeyboardKey.End]: () => moveTo(options.length - 1),
      [KeyboardKey.Enter]: () => choose(activeIndex),
      [KeyboardKey.Space]: () => choose(activeIndex),
      [KeyboardKey.Escape]: () => closeMenu(),
      [KeyboardKey.Tab]: () => setOpen(false),
    };
    const handler = handlers[event.key];
    if (handler) {
      if (event.key !== KeyboardKey.Tab) event.preventDefault();
      handler();
      return;
    }
    if (event.key.length === 1) jumpToLetter(event.key);
  }

  return (
    <div ref={rootRef} className="relative">
      <input type="hidden" name={name} value={value} required={required} />
      <button
        ref={triggerRef}
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-describedby={describedBy}
        onClick={() => (open ? setOpen(false) : openMenu())}
        onKeyDown={onTriggerKeyDown}
        className={cn(
          className,
          "flex items-center justify-between gap-3 text-left transition-colors hover:border-ink/40 focus-visible:border-ink focus-visible:outline-none",
          open && "border-ink",
          invalid && "border-red-700",
        )}
      >
        <span className={cn("truncate", !selected && "text-muted")}>{selected?.label ?? placeholder}</span>
        <ChevronDown aria-hidden="true" className={cn("size-5 shrink-0 text-muted transition-transform duration-200", open && "rotate-180 text-ink")} />
      </button>

      {open && (
        <ul
          ref={listRef}
          id={listId}
          role="listbox"
          tabIndex={-1}
          aria-labelledby={id}
          aria-activedescendant={activeIndex === NO_INDEX ? undefined : optionId(activeIndex)}
          onKeyDown={onListKeyDown}
          className="absolute inset-x-0 top-[calc(100%+6px)] z-30 max-h-72 overflow-y-auto rounded-lg border border-field-line bg-white p-1.5 shadow-[0_12px_32px_-8px_rgba(27,35,38,0.25)] focus:outline-none"
        >
          {options.map((option, index) => {
            const isSelected = option.value === value;
            return (
              <li
                key={option.value}
                id={optionId(index)}
                role="option"
                aria-selected={isSelected}
                onPointerEnter={() => setActiveIndex(index)}
                onClick={() => choose(index)}
                className={cn(
                  "flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-md px-3 text-[15px] text-ink",
                  index === activeIndex && "bg-accent/25",
                  isSelected && "font-semibold",
                )}
              >
                {option.label}
                {isSelected && <Check aria-hidden="true" className="size-4 shrink-0" />}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
