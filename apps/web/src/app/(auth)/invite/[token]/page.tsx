import { Suspense } from "react";
import type { Metadata } from "next";
import { AuthCardSkeleton, InviteRoute } from "@/core/features/auth";

export const metadata: Metadata = {
  title: "TaskFlow — دعوت‌نامه",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <Suspense fallback={<AuthCardSkeleton />}>
      <InviteRoute />
    </Suspense>
  );
}
