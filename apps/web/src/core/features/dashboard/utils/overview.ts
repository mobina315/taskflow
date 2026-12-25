import type { Project } from "@/core/features/projects/types/project";
import type { Task } from "@/core/features/tasks/types/task";
import { numberFa } from "@/core/features/shared/utils/persian";

export function overviewStats(tasks: Task[], projects: Project[]) {
  const pending = projects.filter((project) => project.pending).length;
  const doing = tasks.filter((task) => task.status === "doing").length;
  return [
    {
      label: "پروژه‌های فعال",
      value: projects.length - pending,
      note: `${numberFa(pending)} پروژه در انتظار شروع`,
    },
    {
      label: "وظایف در حال انجام",
      value: doing,
      note: `${numberFa(Math.abs(doing - 21))} مورد نسبت به هفته قبل`,
      up: doing > 21,
      down: doing < 21,
    },
    {
      label: "نیازمند بازبینی",
      value: tasks.filter((task) => task.status === "review").length,
      note: "در انتظار بررسی لید",
    },
    {
      label: "وظایف تکمیل‌شده",
      value: tasks.filter((task) => task.status === "done").length,
      note: "در این ماه",
    },
  ];
}
