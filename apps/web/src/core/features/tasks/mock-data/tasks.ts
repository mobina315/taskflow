import { initialProjects } from "@/core/features/projects/mock-data/projects";
import { currentUser, members } from "@/core/features/teams/mock-data/team";
import type { Task } from "../types/task";

// Keep the reference snapshot and the expanded task list on the same data source.
const recent: Task[] = [
  {
    id: "TASK-124",
    title: "طراحی ساختار صفحه داشبورد",
    project: "TaskFlow",
    assignee: currentUser,
    status: "doing",
    progress: 65,
    due: "2026-12-16",
  },
  {
    id: "TASK-121",
    title: "بازبینی کامپوننت فرم",
    project: "TaskFlow",
    assignee: "علی",
    status: "review",
    progress: 90,
    due: "2026-12-15",
  },
  {
    id: "TASK-118",
    title: "مستندسازی API پروژه",
    project: "وب‌سایت",
    assignee: "سارا",
    status: "done",
    progress: 100,
    due: "2026-12-13",
  },
  {
    id: "TASK-115",
    title: "بررسی خطای ورود کاربر",
    project: "پنل مدیریت",
    assignee: currentUser,
    status: "doing",
    progress: 35,
    due: "2026-12-18",
  },
  {
    id: "TASK-114",
    title: "تحویل مستندات",
    project: "وب‌سایت",
    assignee: "سارا",
    status: "doing",
    progress: 70,
    due: "2026-12-17",
  },
];

const milestones = [
  "تست نسخه نهایی",
  "بهینه‌سازی عملکرد",
  "اصلاح نسخه موبایل",
  "بررسی دسترسی‌ها",
  "طراحی رابط کاربری",
  "تدوین برنامه انتشار",
  "تحلیل نیازمندی‌ها",
];
const activeProjects = initialProjects
  .filter((project) => !project.pending)
  .map((project) => project.name);
const earlier = milestones.flatMap((milestone, step) =>
  activeProjects.map((project, index): Task => {
    const offset = step * activeProjects.length + index;
    const status = offset < 21 ? "doing" : offset < 26 ? "review" : "done";
    const day = status === "done" ? 3 + (offset % 10) : 19 + (offset % 3);
    return {
      id: `TASK-${113 - offset}`,
      title: `${milestone} ${project}`,
      project,
      assignee: members[offset % members.length],
      status,
      progress:
        status === "done" ? 100 : status === "review" ? 90 : 20 + index * 10,
      due: `2026-12-${String(day).padStart(2, "0")}`,
    };
  }),
);

export const initialTasks = [...recent, ...earlier];
