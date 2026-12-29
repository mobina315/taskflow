import type { Metadata } from "next";
import { CreateOrganizationPage } from "@/core/features/auth";

export const metadata: Metadata = {
  title: "TaskFlow — ساخت سازمان",
};

export default function Page() {
  return <CreateOrganizationPage />;
}
