import type { Metadata } from "next";
import { ForgotPasswordPage } from "@/core/features/auth";

export const metadata: Metadata = {
  title: "TaskFlow — بازیابی رمز عبور",
};

export default function Page() {
  return <ForgotPasswordPage />;
}
