import {
  CalendarDays,
  FolderKanban,
  LayoutDashboard,
  ListChecks,
  Settings,
  Users,
} from "lucide-react";

export const navigation = [
  { key: "dashboard", label: "داشبورد", icon: LayoutDashboard },
  { key: "projects", label: "پروژه‌ها", icon: FolderKanban },
  { key: "mine", label: "وظایف من", icon: ListChecks },
  { key: "calendar", label: "تقویم", icon: CalendarDays },
  { key: "members", label: "اعضای تیم", icon: Users },
  { key: "settings", label: "تنظیمات", icon: Settings },
] as const;

export type Destination = (typeof navigation)[number]["key"];
export type Modal =
  Exclude<Destination, "dashboard" | "mine"> | "project" | "task";
