import type { ReactNode } from "react";
import { ProtectedRoute } from "@/core/features/auth";

export default function ProtectedAppLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <ProtectedRoute>{children}</ProtectedRoute>;
}
