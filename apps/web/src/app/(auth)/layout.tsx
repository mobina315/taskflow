import type { ReactNode } from "react";
import { AuthLayout } from "@/core/features/auth";

export default function AuthRoutesLayout({ children }: { children: ReactNode }) {
  return <AuthLayout>{children}</AuthLayout>;
}
