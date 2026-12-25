"use client";

import {
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type AriaAttributes,
} from "react";
import { CalendarDays } from "lucide-react";
import { Popover } from "radix-ui";
import { cn } from "../../cn";
import { Input } from "../forms";
import { Button } from "../primitives";
import {
  JalaliDatePicker,
  type JalaliDatePickerProps,
} from "./JalaliDatePicker";
import {
  dateBounds,
  formatJalali,
  isValidIso,
  parseJalaliInput,
  toEnDigits,
  toFaDigits,
} from "./jalali";

export type JalaliDateInputProps = JalaliDatePickerProps & AriaAttributes;

// Insert separators for numeric keyboards, without dropping invalid or excess input.
function displayText(raw: string) {
  const text = toEnDigits(raw.trim())
    .replace(/[-.]/g, "/")
    .replace(/^(\d{4})(\d{1,4})$/, "$1/$2")
    .replace(/^(\d{4}\/\d{2})(\d{1,2})$/, "$1/$2");
  return toFaDigits(text);
}

export function JalaliDateInput({
  value,
  onChange,
  id,
  min,
  max,
  required,
  disabled,
  className,
  ...aria
}: JalaliDateInputProps) {
  const errorId = useId();
  const input = useRef<HTMLInputElement>(null);
  const popup = useRef<HTMLDivElement>(null);
  const returnToInput = useRef(false);
  const [open, setOpen] = useState(false);
  const [touched, setTouched] = useState(false);
  const [draft, setDraft] = useState("");
  // Only an uncommitted edit needs local text. An external selection replaces it.
  if (value && draft) setDraft("");
  const text = draft || formatJalali(value, { empty: "" });
  const bounds = dateBounds(min, max);
  const parsed = parseJalaliInput(text);
  const outside = parsed && !bounds.contains(parsed);
  let error = "";
  if (outside) {
    error =
      parsed < bounds.first
        ? `تاریخ نباید قبل از ${formatJalali(bounds.first)} باشد.`
        : `تاریخ نباید بعد از ${formatJalali(bounds.last)} باشد.`;
  } else if (draft || (value && !isValidIso(value))) {
    error = "تاریخ شمسی معتبر را به صورت سال/ماه/روز وارد کنید.";
  } else if (required && !value && touched) {
    error = "تاریخ را وارد کنید.";
  }
  const showError = Boolean(error && (touched || text.length >= 10 || value));
  const description = [aria["aria-describedby"], showError && errorId]
    .filter(Boolean)
    .join(" ");

  // Even an optional field with a partial edit must fail native form validation.
  useLayoutEffect(() => {
    input.current?.setCustomValidity(error);
  }, [error]);

  function edit(raw: string) {
    const nextText = displayText(raw);
    const iso = parseJalaliInput(nextText);
    const next = iso && bounds.contains(iso) ? iso : "";
    setDraft(next ? "" : nextText);
    setTouched(false);
    // Invalidate the previous ISO immediately, not just on blur or submission.
    if (next !== value) onChange(next);
  }

  return (
    <div dir="rtl" lang="fa" className={cn("grid min-w-0 gap-1", className)}>
      <div className="relative">
        <Input
          {...aria}
          id={id}
          ref={input}
          type="text"
          dir="ltr"
          inputMode="numeric"
          autoComplete="off"
          className="ps-10 text-end tabular-nums"
          placeholder="۱۴۰۵/۰۱/۰۱"
          aria-invalid={showError || aria["aria-invalid"]}
          aria-describedby={description || undefined}
          aria-haspopup="dialog"
          disabled={disabled}
          required={required}
          value={text}
          onChange={(event) => edit(event.currentTarget.value)}
          onBlur={() => setTouched(true)}
          onInvalid={() => setTouched(true)}
          onKeyDown={(event) => {
            if (event.altKey && event.key === "ArrowDown") {
              event.preventDefault();
              returnToInput.current = true;
              setOpen(true);
            }
          }}
        />
        <Popover.Root open={open && !disabled} onOpenChange={setOpen}>
          <Popover.Trigger asChild>
            <Button
              variant="ghost"
              size="icon-sm"
              className="absolute end-1 top-1/2 -translate-y-1/2"
              aria-label="انتخاب از تقویم"
              disabled={disabled}
            >
              <CalendarDays size={16} aria-hidden />
            </Button>
          </Popover.Trigger>
          <Popover.Portal>
            <Popover.Content
              ref={popup}
              dir="rtl"
              lang="fa"
              aria-label="تقویم شمسی"
              sideOffset={8}
              align="end"
              collisionPadding={8}
              className="z-50 max-h-[var(--radix-popover-content-available-height)] max-w-[var(--radix-popover-content-available-width)] overflow-auto rounded-md bg-surface shadow-floating"
              onOpenAutoFocus={(event) => {
                const cell = popup.current?.querySelector<HTMLButtonElement>(
                  '[role="gridcell"][tabindex="0"]:enabled',
                );
                if (cell) {
                  event.preventDefault();
                  cell.focus();
                }
              }}
              onInteractOutside={() => {
                returnToInput.current = false;
              }}
              onCloseAutoFocus={(event) => {
                if (returnToInput.current) {
                  event.preventDefault();
                  input.current?.focus();
                  returnToInput.current = false;
                }
              }}
            >
              <JalaliDatePicker
                value={value}
                min={min}
                max={max}
                required={required}
                disabled={disabled}
                onChange={(iso) => {
                  setDraft("");
                  setTouched(false);
                  onChange(iso);
                  returnToInput.current = true;
                  setOpen(false);
                }}
              />
            </Popover.Content>
          </Popover.Portal>
        </Popover.Root>
      </div>
      {showError && (
        <span role="alert" id={errorId} className="text-xs text-danger">
          {error}
        </span>
      )}
    </div>
  );
}
