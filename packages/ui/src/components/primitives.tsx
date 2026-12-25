import type { ComponentProps, ReactNode } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { LoaderCircle } from "lucide-react";
import { cn } from "../cn";

const button = cva(
  "inline-flex items-center justify-center gap-2 rounded-md border border-transparent font-semibold transition-colors disabled:opacity-60 aria-disabled:opacity-60 aria-disabled:cursor-not-allowed [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary:
          "bg-interactive text-on-brand enabled:hover:bg-hover [&:is(a)]:hover:bg-hover",
        outline: "border-border bg-surface text-text hover:bg-surface-soft",
        secondary: "bg-selected text-brand hover:bg-selected-border",
        ghost: "text-brand hover:bg-surface-soft",
        danger: "bg-danger text-on-brand hover:bg-danger-strong",
        link: "text-brand underline-offset-4 hover:underline",
      },
      size: {
        sm: "min-h-8 px-3 text-xs",
        md: "min-h-10 px-4 text-sm",
        lg: "min-h-12 px-6 text-base",
        icon: "size-10",
        "icon-sm": "size-8",
        "icon-lg": "size-12",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);
export type ButtonProps = ComponentProps<"button"> &
  VariantProps<typeof button> & {
    asChild?: boolean;
    loading?: boolean;
    loadingLabel?: ReactNode;
  };
export function Button({
  variant,
  size,
  loading = false,
  loadingLabel,
  disabled,
  asChild,
  children,
  className,
  type = "button",
  ...props
}: ButtonProps) {
  const classes = cn(button({ variant, size }), className);
  if (asChild) {
    const blocked = disabled || loading;
    return (
      <Slot
        {...props}
        className={classes}
        aria-disabled={blocked || undefined}
        aria-busy={loading || undefined}
        {...(blocked && { inert: true, tabIndex: -1 })}
      >
        {children}
      </Slot>
    );
  }
  return (
    <button
      type={type}
      {...props}
      className={classes}
      disabled={disabled || loading}
      aria-busy={loading || props["aria-busy"]}
    >
      {loading && <Spinner size="sm" />}
      {loading ? (loadingLabel ?? children) : children}
    </button>
  );
}

export type Tone = "neutral" | "info" | "success" | "warning" | "danger";
export const toneClasses: Record<Tone, string> = {
  neutral: "bg-surface-soft text-secondary-text",
  info: "bg-info-soft text-brand",
  success: "bg-success-soft text-success",
  warning: "bg-warning-soft text-warning-text",
  danger: "bg-danger-soft text-danger",
};
export type BadgeProps = ComponentProps<"span"> & {
  tone?: Tone;
  dot?: boolean;
  asChild?: boolean;
};
export function Badge({
  tone = "neutral",
  dot,
  asChild,
  className,
  ...props
}: BadgeProps) {
  const Tag = asChild ? Slot : "span";
  return (
    <Tag
      {...props}
      className={cn(
        "inline-flex w-fit items-center gap-2 whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold",
        toneClasses[tone],
        dot && "before:size-1.5 before:rounded-full before:bg-current",
        className,
      )}
    />
  );
}
export function Card({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      {...props}
      className={cn(
        "rounded-lg border border-border bg-surface text-text shadow-card",
        className,
      )}
    />
  );
}
export function Separator({
  orientation = "horizontal",
  decorative = true,
  className,
  ...props
}: ComponentProps<"div"> & {
  orientation?: "horizontal" | "vertical";
  decorative?: boolean;
}) {
  return (
    <div
      {...props}
      role={decorative ? "none" : "separator"}
      aria-orientation={decorative ? undefined : orientation}
      className={cn(
        "shrink-0 bg-border",
        orientation === "vertical" ? "w-px self-stretch" : "h-px w-full",
        className,
      )}
    />
  );
}
export function Skeleton({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      aria-hidden="true"
      {...props}
      className={cn(
        "h-4 rounded-sm bg-border motion-safe:animate-pulse",
        className,
      )}
    />
  );
}
export function Spinner({
  size = "md",
  label,
  className,
  ...props
}: ComponentProps<"span"> & { size?: "sm" | "md" | "lg"; label?: string }) {
  return (
    <span
      {...props}
      role={label ? "status" : undefined}
      aria-hidden={!label || undefined}
      className={cn("inline-flex items-center", className)}
    >
      <LoaderCircle
        aria-hidden
        className={cn(
          "motion-safe:animate-spin",
          { sm: "size-4", md: "size-5", lg: "size-6" }[size],
        )}
      />
      {label && <span className="sr-only">{label}</span>}
    </span>
  );
}
export function Progress({
  value,
  max = 100,
  className,
  ...props
}: Omit<ComponentProps<"div">, "children"> & { value: number; max?: number }) {
  const limit = Number.isFinite(max) && max > 0 ? max : 100;
  const current = Number.isFinite(value)
    ? Math.min(limit, Math.max(value, 0))
    : 0;
  return (
    <div
      {...props}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={limit}
      aria-valuenow={current}
      className={cn("h-1.5 overflow-hidden rounded-full bg-track", className)}
    >
      <div
        className="h-full rounded-full bg-accent motion-safe:transition-[width]"
        style={{ width: `${(100 * current) / limit}%` }}
      />
    </div>
  );
}
const sizes = {
  xs: "text-xs",
  sm: "text-sm",
  md: "text-base",
  lg: "text-lg",
  xl: "text-xl",
  "2xl": "text-2xl",
  "3xl": "text-3xl",
};
export type TextSize = keyof typeof sizes;
export function Heading({
  level = 2,
  size = "lg",
  className,
  ...props
}: ComponentProps<"h2"> & { level?: 1 | 2 | 3 | 4 | 5 | 6; size?: TextSize }) {
  const Tag = `h${level}` as const;
  return (
    <Tag
      {...props}
      className={cn("font-bold leading-normal", sizes[size], className)}
    />
  );
}
export function Text({
  as: Tag = "span",
  tone = "default",
  size = "sm",
  className,
  ...props
}: Omit<ComponentProps<"span">, "ref"> & {
  as?: "p" | "span" | "small";
  size?: TextSize;
  tone?: "default" | "muted" | "success" | "danger";
}) {
  return (
    <Tag
      {...props}
      className={cn(
        sizes[size],
        {
          default: "text-text",
          muted: "text-secondary-text",
          success: "text-success",
          danger: "text-danger",
        }[tone],
        className,
      )}
    />
  );
}
