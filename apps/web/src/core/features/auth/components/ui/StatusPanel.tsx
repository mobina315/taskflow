import type { ReactNode } from "react";
import { Notice, type Tone } from "@taskflow/ui";

export function StatusPanel({
  tone,
  icon,
  title,
  children,
  actions,
}: {
  tone: Tone;
  icon: ReactNode;
  title: string;
  children: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <div className="grid gap-4">
      <Notice tone={tone} icon={icon}>
        <strong className="block font-semibold">{title}</strong>
        <span>{children}</span>
      </Notice>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}
