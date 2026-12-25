"use client";

import { useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "../../cn";
import { Select } from "../forms";
import { Button } from "../primitives";
import {
  addDays,
  dateBounds,
  isValidIso,
  isoToJalali,
  JALALI_MONTHS,
  JALALI_WEEKDAYS,
  jalaliMonthLength,
  jalaliToIso,
  jalaliWeekday,
  todayIso,
  toFaDigits,
} from "./jalali";

export interface JalaliDatePickerProps {
  /** Gregorian YYYY-MM-DD, or an empty string when nothing is selected. */
  value: string;
  onChange: (value: string) => void;
  min?: string;
  max?: string;
  disabled?: boolean;
  required?: boolean;
  id?: string;
  className?: string;
}

export function JalaliDatePicker({
  value,
  onChange,
  min,
  max,
  disabled,
  required,
  id,
  className,
}: JalaliDatePickerProps) {
  const today = todayIso();
  const bounds = dateBounds(min, max);
  const initial = isValidIso(value) ? value : today;
  const [cursor, setCursor] = useState(initial);
  const [previous, setPrevious] = useState(value);
  if (value !== previous) {
    setPrevious(value);
    setCursor(initial);
  }

  const active = bounds.clamp(cursor);
  const { jy, jm, jd } = isoToJalali(active)!;
  const first = isoToJalali(bounds.first)!;
  const last = isoToJalali(bounds.last)!;
  const caption = `${JALALI_MONTHS[jm - 1]} ${toFaDigits(jy)}`;
  const offset = jalaliWeekday(jalaliToIso(jy, jm, 1)!);
  const length = jalaliMonthLength(jy, jm);
  const firstYear = Math.max(first.jy, jy - 80);
  const lastYear = Math.min(last.jy, jy + 80);
  const blocked = disabled || bounds.first > bounds.last;
  const activeCell = useRef<HTMLButtonElement>(null);
  const moving = useRef(false);
  useLayoutEffect(() => {
    if (moving.current) activeCell.current?.focus();
    moving.current = false;
  }, [active]);

  function moveMonths(delta: number) {
    const total = jy * 12 + jm - 1 + delta;
    const year = Math.floor(total / 12);
    const month = (total % 12) + 1;
    const target = jalaliToIso(
      year,
      month,
      Math.min(jd, jalaliMonthLength(year, month)),
    );
    return target
      ? bounds.clamp(target)
      : delta < 0
        ? bounds.first
        : bounds.last;
  }

  function navigate(event: KeyboardEvent<HTMLButtonElement>) {
    const weekday = jalaliWeekday(active);
    let next: string;
    switch (event.key) {
      case "ArrowLeft":
        next = addDays(active, 1);
        break;
      case "ArrowRight":
        next = addDays(active, -1);
        break;
      case "ArrowUp":
        next = addDays(active, -7);
        break;
      case "ArrowDown":
        next = addDays(active, 7);
        break;
      case "Home":
        next = addDays(active, -weekday);
        break;
      case "End":
        next = addDays(active, 6 - weekday);
        break;
      case "PageUp":
        next = moveMonths(event.shiftKey ? -12 : -1);
        break;
      case "PageDown":
        next = moveMonths(event.shiftKey ? 12 : 1);
        break;
      default:
        return;
    }
    event.preventDefault();
    next = bounds.clamp(next);
    moving.current = next !== active;
    setCursor(next);
  }

  return (
    <div
      dir="rtl"
      lang="fa"
      id={id}
      className={cn(
        "w-80 max-w-full rounded-md border border-border bg-surface p-3 text-sm text-text",
        className,
      )}
    >
      <div className="mb-2 flex items-center gap-1">
        <Button
          variant="ghost"
          size="icon-sm"
          className="shrink-0"
          aria-label="ماه قبل"
          disabled={blocked || (jy === first.jy && jm === first.jm)}
          onClick={() => setCursor(moveMonths(-1))}
        >
          <ChevronRight size={16} aria-hidden />
        </Button>
        <Select
          aria-label="ماه"
          value={jm}
          disabled={blocked}
          className="min-h-8 flex-1 px-1 py-1"
          onChange={(event) =>
            setCursor(moveMonths(Number(event.target.value) - jm))
          }
        >
          {JALALI_MONTHS.map((month, index) => (
            <option
              key={month}
              value={index + 1}
              disabled={
                (jy === first.jy && index + 1 < first.jm) ||
                (jy === last.jy && index + 1 > last.jm)
              }
            >
              {month}
            </option>
          ))}
        </Select>
        <Select
          aria-label="سال"
          value={jy}
          disabled={blocked}
          className="min-h-8 w-20 px-1 py-1 tabular-nums"
          onChange={(event) =>
            setCursor(moveMonths((Number(event.target.value) - jy) * 12))
          }
        >
          {Array.from({ length: lastYear - firstYear + 1 }, (_, index) => (
            <option key={firstYear + index} value={firstYear + index}>
              {toFaDigits(firstYear + index)}
            </option>
          ))}
        </Select>
        <Button
          variant="ghost"
          size="icon-sm"
          className="shrink-0"
          aria-label="ماه بعد"
          disabled={blocked || (jy === last.jy && jm === last.jm)}
          onClick={() => setCursor(moveMonths(1))}
        >
          <ChevronLeft size={16} aria-hidden />
        </Button>
      </div>
      <span className="sr-only" aria-live="polite">
        {caption}
      </span>
      <div
        role="grid"
        aria-label={caption}
        aria-disabled={blocked || undefined}
      >
        <div role="row" className="grid grid-cols-7 text-center">
          {JALALI_WEEKDAYS.map((name, index) => (
            <span
              key={name}
              role="columnheader"
              aria-label={name}
              className={cn(
                "py-1 text-xs font-medium text-secondary-text",
                index === 6 && "text-danger",
              )}
            >
              {name[0]}
            </span>
          ))}
        </div>
        {Array.from({ length: Math.ceil((offset + length) / 7) }, (_, week) => (
          <div
            key={week}
            role="row"
            className="grid grid-cols-7 justify-items-center"
          >
            {JALALI_WEEKDAYS.map((weekday, column) => {
              const day = week * 7 + column + 1 - offset;
              const iso = jalaliToIso(jy, jm, day);
              if (!iso)
                return (
                  <span key={column} role="gridcell" aria-disabled="true" />
                );
              const selected = iso === value && bounds.contains(iso);
              return (
                <button
                  key={iso}
                  type="button"
                  role="gridcell"
                  ref={iso === active ? activeCell : undefined}
                  tabIndex={iso === active ? 0 : -1}
                  aria-label={`${weekday} ${toFaDigits(day)} ${caption}`}
                  aria-selected={selected}
                  aria-current={iso === today ? "date" : undefined}
                  disabled={blocked || !bounds.contains(iso)}
                  className={cn(
                    "my-0.5 size-9 max-w-full rounded-sm tabular-nums focus-visible:outline-offset-0 disabled:opacity-40",
                    selected
                      ? "bg-interactive font-semibold text-on-brand"
                      : "enabled:hover:bg-selected",
                    !selected &&
                      iso === today &&
                      "border border-focus font-semibold",
                    !selected && column === 6 && "text-danger",
                  )}
                  onFocus={() => setCursor(iso)}
                  onKeyDown={navigate}
                  onClick={() => onChange(iso)}
                >
                  {toFaDigits(day)}
                </button>
              );
            })}
          </div>
        ))}
      </div>
      <div className="mt-2 flex justify-between border-t border-border pt-2">
        <Button
          variant="secondary"
          size="sm"
          disabled={blocked || !bounds.contains(today)}
          onClick={() => onChange(today)}
        >
          امروز
        </Button>
        {!required && (
          <Button
            variant="ghost"
            size="sm"
            disabled={disabled || !value}
            onClick={() => onChange("")}
          >
            پاک کردن
          </Button>
        )}
      </div>
    </div>
  );
}
