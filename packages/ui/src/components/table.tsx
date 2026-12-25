"use client";

import { useState, type ComponentProps, type ReactNode } from "react";
import { Check, Pencil, X } from "lucide-react";
import { cn } from "../cn";
import { Button } from "./primitives";
import { Input } from "./forms";

export function Table({ className, ...props }: ComponentProps<"table">) {
  return (
    <div
      className="min-w-0 overflow-x-auto rounded-sm"
      tabIndex={0}
      role="region"
      aria-label={props["aria-label"] ?? "جدول"}
    >
      <table
        {...props}
        className={cn(
          "w-full border-collapse text-start text-sm [&_th]:bg-surface-soft [&_th]:text-xs [&_th]:font-semibold [&_th]:text-secondary-text [&_th]:border-b [&_th]:border-border [&_:is(th,td)]:text-start [&_:is(th,td)]:whitespace-nowrap [&_:is(th,td)]:px-2 [&_:is(th,td)]:py-[var(--row-padding,0.75rem)] [&_tbody_tr:not(:last-child)]:border-b [&_tr]:border-border [&_tbody_tr:hover]:bg-surface-soft",
          className,
        )}
      />
    </div>
  );
}
export type DataColumn<T> = {
  id: string;
  header: string;
  value: (row: T) => string | number;
  render?: (row: T) => ReactNode;
  sortable?: boolean;
  compare?: (a: T, b: T) => number;
  filterOptions?: readonly { label: string; value: string }[];
  edit?: {
    validate?: (text: string, row: T) => string | undefined;
    save: (text: string, row: T) => Promise<void> | void;
  };
};

export function EditableCell<T>({
  column,
  row,
  id,
  children,
}: {
  column: DataColumn<T>;
  row: T;
  id: string;
  children: ReactNode;
}) {
  const [draft, setDraft] = useState<string>();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const edit = column.edit;
  if (!edit) return children;
  if (draft === undefined)
    return (
      <div className="flex items-center justify-between gap-2">
        {children}
        <Button
          size="icon-sm"
          variant="ghost"
          aria-label={`ویرایش ${column.header} ${id}`}
          onClick={() => {
            setError("");
            setDraft(String(column.value(row)));
          }}
        >
          <Pencil size={14} />
        </Button>
      </div>
    );
  async function commit() {
    if (!edit || draft === undefined || pending) return;
    const message = edit.validate?.(draft, row);
    if (message) {
      setError(message);
      return;
    }
    setPending(true);
    try {
      await edit.save(draft, row);
      setDraft(undefined);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "ذخیره انجام نشد.");
    } finally {
      setPending(false);
    }
  }
  return (
    <div className="min-w-48">
      <div className="flex gap-1 items-center">
        <Input
          autoFocus
          dir="auto"
          aria-label={`مقدار ${column.header}`}
          aria-invalid={!!error}
          value={draft}
          disabled={pending}
          onChange={(event) => {
            setDraft(event.target.value);
            setError("");
          }}
          onKeyDown={(event) => {
            if (event.nativeEvent.isComposing) return;
            if (event.key === "Enter") {
              event.preventDefault();
              void commit();
            }
            if (event.key === "Escape") {
              event.preventDefault();
              event.stopPropagation();
              setDraft(undefined);
            }
          }}
        />
        <Button
          size="icon-sm"
          loading={pending}
          aria-label="ذخیره"
          onClick={commit}
        >
          <Check size={16} />
        </Button>
        <Button
          size="icon-sm"
          variant="ghost"
          disabled={pending}
          aria-label="انصراف"
          onClick={() => setDraft(undefined)}
        >
          <X size={16} />
        </Button>
      </div>
      {error && (
        <span className="text-xs text-danger" role="alert">
          {error}
        </span>
      )}
    </div>
  );
}
