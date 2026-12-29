import type { Metadata } from "next";
import { Dashboard } from "@/core/features/dashboard";

export const metadata: Metadata = {
  title: "TaskFlow — داشبورد",
  description: "مدیریت پروژه‌ها و وظایف تیم",
};

export default function DashboardPage() {
  return <Dashboard />;
}
