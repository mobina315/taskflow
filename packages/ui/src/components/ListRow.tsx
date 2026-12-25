import type { ComponentProps } from "react";
import styles from "./ListRow.module.css";

export type ListRowProps = ComponentProps<"button">;

export function ListRow({ type = "button", className, ...props }: ListRowProps) {
  return (
    <button
      {...props}
      type={type}
      className={[styles.listRow, className].filter(Boolean).join(" ")}
    />
  );
}
