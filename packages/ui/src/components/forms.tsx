"use client";
import {
  cloneElement,
  useEffect,
  useId,
  useRef,
  useState,
  type ComponentProps,
  type ReactElement,
  type ReactNode,
} from "react";
import { Search, X } from "lucide-react";
import { cn } from "../cn";
import { Button } from "./primitives";

const field =
  "block w-full min-w-0 rounded-md border border-border bg-surface px-3 py-2 text-sm text-text placeholder:text-secondary-text focus:border-focus disabled:bg-disabled disabled:opacity-70 aria-invalid:border-danger aria-invalid:focus:outline-danger";
export function Input({ className, ...props }: ComponentProps<"input">) {
  return <input {...props} className={cn(field, "min-h-10", className)} />;
}
export function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  return (
    <textarea
      {...props}
      className={cn(field, "min-h-24 resize-y", className)}
    />
  );
}
export function Select({ className, ...props }: ComponentProps<"select">) {
  return <select {...props} className={cn(field, "min-h-10", className)} />;
}
export function Label({ className, ...props }: ComponentProps<"label">) {
  return (
    <label
      {...props}
      className={cn("text-sm font-medium text-text", className)}
    />
  );
}

type FieldControl = Pick<
  ComponentProps<"input">,
  "id" | "aria-describedby" | "aria-invalid"
>;
export type FormFieldProps = {
  id?: string;
  label: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  children: ReactElement<FieldControl>;
  className?: string;
};
export function FormField({
  id,
  label,
  hint,
  error,
  children,
  className,
}: FormFieldProps) {
  const generated = useId();
  const controlId = id ?? children.props.id ?? generated;
  const messageId = `${controlId}-message`;
  const description = [
    children.props["aria-describedby"],
    (error || hint) && messageId,
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <div className={cn("grid min-w-0 gap-2", className)}>
      <Label htmlFor={controlId}>{label}</Label>
      {cloneElement(children, {
        id: controlId,
        "aria-invalid": error ? true : children.props["aria-invalid"],
        "aria-describedby": description || undefined,
      })}
      {error ? (
        <span role="alert" className="text-xs text-danger" id={messageId}>
          {error}
        </span>
      ) : hint ? (
        <span className="text-xs text-secondary-text" id={messageId}>
          {hint}
        </span>
      ) : null}
    </div>
  );
}

type ToggleProps = Omit<ComponentProps<"input">, "type">;
export function Checkbox({
  indeterminate = false,
  className,
  ref,
  ...props
}: ToggleProps & { indeterminate?: boolean }) {
  return (
    <input
      {...props}
      type="checkbox"
      ref={(node) => {
        if (node) node.indeterminate = indeterminate;
        if (typeof ref === "function") return ref(node);
        if (ref) ref.current = node;
      }}
      className={cn(
        "size-4 shrink-0 accent-interactive disabled:opacity-60",
        className,
      )}
    />
  );
}
export function Switch({ className, ...props }: ToggleProps) {
  return (
    <input
      {...props}
      role="switch"
      type="checkbox"
      className={cn(
        "h-6 w-11 shrink-0 appearance-none rounded-full bg-secondary-text p-1 before:block before:size-4 before:rounded-full before:bg-surface checked:bg-interactive checked:before:ms-auto disabled:opacity-60 forced-colors:appearance-auto",
        className,
      )}
    />
  );
}

export type SearchInputProps = Omit<
  ComponentProps<"input">,
  "onChange" | "type" | "value" | "defaultValue" | "onSearch"
> & {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  onSearch?: (value: string) => void;
  delay?: number;
};
export function SearchInput({
  value,
  defaultValue = "",
  onValueChange,
  onSearch,
  delay = 300,
  onKeyDown,
  placeholder = "جست‌وجو…",
  className,
  disabled,
  readOnly,
  ref,
  ...props
}: SearchInputProps) {
  const [local, setLocal] = useState(defaultValue);
  const term = value ?? local;
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const callback = useRef(onSearch);
  useEffect(() => {
    callback.current = onSearch;
  }, [onSearch]);
  useEffect(() => () => clearTimeout(timer.current), [disabled, delay]);
  function update(next: string) {
    clearTimeout(timer.current);
    if (value === undefined) setLocal(next);
    onValueChange?.(next);
    if (onSearch)
      timer.current = setTimeout(() => callback.current?.(next), delay);
  }
  return (
    <div className="relative min-w-0">
      <Search
        aria-hidden
        size={16}
        className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-secondary-text"
      />
      <Input
        aria-label={placeholder}
        {...props}
        ref={ref}
        disabled={disabled}
        readOnly={readOnly}
        type="search"
        placeholder={placeholder}
        value={term}
        className={cn(
          "px-10 [&::-webkit-search-cancel-button]:hidden",
          className,
        )}
        onChange={(e) => update(e.target.value)}
        onKeyDown={(e) => {
          onKeyDown?.(e);
          if (!e.defaultPrevented && !readOnly && term && e.key === "Escape") {
            e.preventDefault();
            e.stopPropagation();
            update("");
          }
        }}
      />
      {term && !readOnly && (
        <Button
          size="icon-sm"
          variant="ghost"
          aria-label="پاک کردن جست‌وجو"
          disabled={disabled}
          className="absolute end-1 top-1/2 -translate-y-1/2"
          onClick={(e) => {
            e.currentTarget.parentElement?.querySelector("input")?.focus();
            update("");
          }}
        >
          <X size={16} />
        </Button>
      )}
    </div>
  );
}
