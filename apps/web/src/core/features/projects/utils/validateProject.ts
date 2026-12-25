import { normalize } from "@/core/features/shared/utils/persian";
import type { Project } from "../types/project";

export function validateProject(name: string, projects: Project[]) {
  const normalized = normalize(name);
  if (!normalized) return "نام پروژه را وارد کنید.";
  if (projects.some((project) => normalize(project.name) === normalized)) {
    return "پروژه‌ای با این نام وجود دارد.";
  }
}
