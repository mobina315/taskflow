import type { Metadata } from "next";
import { LoginPage } from "@/core/features/auth";

export const metadata: Metadata = {
  title: "TaskFlow — ورود",
};

export default function Page() {
  return <LoginPage />;
}
