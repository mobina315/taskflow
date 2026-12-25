import type { Project } from "../types/project";

const activeProjects = [
  "TaskFlow",
  "وب‌سایت",
  "پنل مدیریت",
  "اپلیکیشن",
  "پشتیبانی",
  "تحلیل داده",
  "مرکز راهنما",
  "فروشگاه",
];
export const initialProjects: Project[] = [
  ...activeProjects.map((name) => ({ name, pending: false })),
  { name: "باشگاه مشتریان", pending: true },
  { name: "سامانه آموزش", pending: true },
];
