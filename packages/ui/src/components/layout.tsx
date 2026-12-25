import { type ComponentProps, type ReactNode } from "react";
import { cn } from "../cn";
import { Card, Heading, Text, toneClasses, type Tone } from "./primitives";

export function Notice({
  tone = "info",
  icon,
  children,
  className,
  ...props
}: ComponentProps<"div"> & { tone?: Tone; icon?: ReactNode }) {
  return (
    <div
      role={tone === "danger" ? "alert" : "status"}
      {...props}
      className={cn(
        "flex items-start gap-2 rounded-md px-4 py-3 text-sm",
        toneClasses[tone],
        className,
      )}
    >
      {icon && <span aria-hidden>{icon}</span>}
      <div>{children}</div>
    </div>
  );
}
export function PageHeader({
  title,
  eyebrow,
  actions,
  aside,
  className,
}: {
  title: ReactNode;
  eyebrow?: ReactNode;
  actions?: ReactNode;
  aside?: ReactNode;
  className?: string;
}) {
  return (
    <header
      className={cn(
        "mb-8 flex items-center gap-2 max-[800px]:mb-6 max-[560px]:flex-wrap max-[560px]:gap-y-4",
        className,
      )}
    >
      <div className="min-w-0">
        {eyebrow && <Text tone="muted">{eyebrow}</Text>}
        <Heading level={1} size="2xl" className="mt-1 max-[800px]:text-xl">
          {title}
        </Heading>
      </div>
      {actions && (
        <div className="ms-auto flex items-center gap-2 max-[560px]:order-1 max-[560px]:w-full max-[560px]:[&>button]:flex-1">
          {actions}
        </div>
      )}
      {aside && <div className="max-[560px]:ms-auto">{aside}</div>}
    </header>
  );
}
export function StatCard({
  label,
  value,
  note,
  tone = "muted",
  className,
}: {
  label: ReactNode;
  value: ReactNode;
  note?: ReactNode;
  tone?: "muted" | "success" | "danger";
  className?: string;
}) {
  return (
    <Card
      className={cn(
        "min-w-0 px-6 py-4 wrap-anywhere max-[1280px]:px-4 max-[400px]:p-3",
        className,
      )}
    >
      <Text tone="muted" className="block">
        {label}
      </Text>
      <Text
        className="mt-2 mb-1 block font-bold max-[800px]:text-2xl"
        size="3xl"
      >
        {value}
      </Text>
      {note && (
        <Text className="block [&_svg]:inline-block" size="xs" tone={tone}>
          {note}
        </Text>
      )}
    </Card>
  );
}
export function Sidebar<K extends string>({
  label,
  items,
  active,
  onSelect,
  brand,
  header,
  footer,
}: {
  label: string;
  items: readonly {
    key: K;
    label: string;
    icon: ReactNode;
    badge?: ReactNode;
  }[];
  active?: K;
  onSelect: (key: K) => void;
  brand?: ReactNode;
  header?: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <aside className="sticky top-0 flex h-dvh flex-col gap-8 overflow-y-auto bg-brand px-4 py-6 text-on-brand max-[800px]:static max-[800px]:h-auto max-[800px]:flex-row max-[800px]:items-center max-[800px]:gap-3 max-[800px]:p-2">
      {brand && (
        <div className="px-3 text-2xl font-bold max-[800px]:text-xl max-[560px]:hidden">
          {brand}
        </div>
      )}
      {header && (
        <div className="mx-2 rounded-md border border-on-brand/15 bg-on-brand/10 p-4 max-[800px]:hidden">
          {header}
        </div>
      )}
      <nav
        aria-label={label}
        className="grid flex-1 content-start gap-2 max-[800px]:flex max-[800px]:justify-between max-[800px]:gap-1"
      >
        {items.map((item) => (
          <button
            key={item.key}
            type="button"
            title={item.label}
            aria-label={item.label}
            aria-current={active === item.key ? "page" : undefined}
            onClick={() => onSelect(item.key)}
            className="flex items-center gap-2 rounded-md p-3 text-on-brand/90 hover:bg-on-brand/15 focus-visible:outline-on-brand aria-[current=page]:bg-on-brand/15 aria-[current=page]:text-on-brand max-[800px]:min-h-11 max-[800px]:flex-1 max-[800px]:justify-center max-[800px]:p-2"
          >
            <span aria-hidden className="text-selected-border">
              {item.icon}
            </span>
            <span
              className={cn(
                "whitespace-nowrap",
                active !== item.key && "max-[800px]:hidden",
              )}
            >
              {item.label}
            </span>
            {item.badge != null && (
              <span className="ms-auto max-[800px]:hidden">{item.badge}</span>
            )}
          </button>
        ))}
      </nav>
      {footer && (
        <div className="mt-auto p-2 text-xs text-on-brand/85 max-[800px]:hidden">
          {footer}
        </div>
      )}
    </aside>
  );
}
export function FilterGroup<K extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: readonly { value: K; label: string }[];
  value: K;
  onChange: (key: K) => void;
}) {
  return (
    <div
      className="flex flex-wrap gap-2 max-[400px]:grid max-[400px]:grid-cols-2"
      role="group"
      aria-label={label}
    >
      {options.map((option) => (
        <button
          type="button"
          key={option.value}
          aria-pressed={value === option.value}
          onClick={() => onChange(option.value)}
          className="rounded-sm border border-border bg-surface-soft px-3 py-2 text-xs text-secondary-text hover:bg-selected aria-pressed:border-selected-border aria-pressed:bg-selected aria-pressed:text-brand max-[560px]:px-2"
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
