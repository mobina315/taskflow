import { Check, CircleCheck } from "lucide-react";

export function CheckList({
  items,
  variant = "badge",
  className,
}: {
  items: string[];
  variant?: "simple" | "badge";
  className?: string;
}) {
  if (variant === "simple") {
    return (
      <ul
        className={["grid gap-2 text-sm text-secondary-text", className]
          .filter(Boolean)
          .join(" ")}
      >
        {items.map((item) => (
          <li key={item} className="flex items-center gap-2">
            <CircleCheck
              size={16}
              aria-hidden
              className="shrink-0 text-success"
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <ul className={["grid gap-3", className].filter(Boolean).join(" ")}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-sm text-text">
          <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-success-soft text-success">
            <Check size={12} aria-hidden />
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
