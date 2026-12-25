import { normalize } from "@/core/features/shared/utils/persian";
import type { Status } from "../constants/statuses";
import type { Scope, Task } from "../types/task";

export function selectTasks(
  tasks: Task[],
  scope: Scope,
  filter: Status | "all",
  query: string,
) {
  const isRecent = scope === "recent";
  const project =
    typeof scope === "object" && "project" in scope ? scope.project : undefined;
  const assignee =
    typeof scope === "object" && "assignee" in scope
      ? scope.assignee
      : undefined;
  const term = normalize(query);
  const scopedTasks = isRecent ? tasks.slice(0, 4) : tasks;
  const visible = scopedTasks.filter(
    (task) =>
      (!project || task.project === project) &&
      (!assignee || task.assignee === assignee) &&
      (filter === "all" || task.status === filter) &&
      (!term ||
        normalize(
          `${task.title} ${task.id} ${task.project} ${task.assignee}`,
        ).includes(term)),
  );
  return { isRecent, project, assignee, visible };
}

export function selectDeadlines(tasks: Task[]) {
  const calendar = tasks
    .filter((task) => task.status !== "done")
    .sort((a, b) => a.due.localeCompare(b.due));
  const nearest = calendar.slice(0, 3);
  // The panel shows the three nearest items in task-list order, unlike the calendar.
  return {
    calendar,
    deadlines: tasks.filter((task) => nearest.includes(task)),
  };
}

export function countTasks(tasks: Task[], field: "project" | "assignee") {
  const counts = new Map<string, number>();
  for (const task of tasks)
    counts.set(task[field], (counts.get(task[field]) ?? 0) + 1);
  return counts;
}
