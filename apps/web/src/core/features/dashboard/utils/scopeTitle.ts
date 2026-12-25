import type { Scope } from "@/core/features/tasks/types/task";

export function scopeTitle(scope: Scope, currentUser: string) {
  if (scope === "recent") return "وظایف اخیر";
  if (scope === "all") return "همه وظایف";
  if ("project" in scope) return `وظایف پروژه ${scope.project}`;
  return scope.assignee === currentUser
    ? "وظایف من"
    : `وظایف ${scope.assignee}`;
}
