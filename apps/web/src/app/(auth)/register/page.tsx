import { Suspense } from "react";
import type { Metadata } from "next";
import { AuthCardSkeleton, RegisterRoute } from "@/core/features/auth";

export const metadata: Metadata = {
  title: "TaskFlow — ثبت‌نام کارمند",
};

export default function Page() {
  return (
    <Suspense fallback={<AuthCardSkeleton />}>
      <RegisterRoute />
    </Suspense>
  );
}
