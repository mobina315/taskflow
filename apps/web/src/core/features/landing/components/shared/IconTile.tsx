import type { ReactNode } from "react";

export function IconTile({
  children,
  size = "md",
  className,
}: {
  children: ReactNode;
  size?: "sm" | "md";
  className?: string;
}) {
  return (
    <span
      className={[
        "grid place-items-center rounded-md bg-info-soft text-brand",
        size === "sm" ? "size-9" : "size-11",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </span>
  );
}
