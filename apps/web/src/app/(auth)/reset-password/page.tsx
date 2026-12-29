import { Suspense } from "react";
import type { Metadata } from "next";
import { AuthCardSkeleton, ResetPasswordRoute } from "@/core/features/auth";

export const metadata: Metadata = {
  title: "TaskFlow — تعیین رمز عبور تازه",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <Suspense fallback={<AuthCardSkeleton />}>
      <ResetPasswordRoute />
    </Suspense>
  );
}
