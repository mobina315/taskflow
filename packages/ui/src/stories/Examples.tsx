import type { ReactNode } from "react";

export function Row({ children }: { children: ReactNode }) {
  return (
    <div
      dir="rtl"
      lang="fa"
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: 12,
      }}
    >
      {children}
    </div>
  );
}

export function Stack({ children }: { children: ReactNode }) {
  return (
    <div
      dir="rtl"
      lang="fa"
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        gap: 12,
        maxWidth: "30rem",
        overflowWrap: "anywhere",
      }}
    >
      {children}
    </div>
  );
}
