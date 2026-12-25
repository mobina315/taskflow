import { initialTasks } from "../mock-data/tasks";
import type { Task, TaskDraft } from "../types/task";

export interface TaskService {
  list(): Task[];
  save(tasks: Task[], draft: TaskDraft, id?: string): Task[];
  rename(tasks: Task[], id: string, title: string): Task[];
  complete(tasks: Task[], ids: string[]): Task[];
}

export const taskService: TaskService = {
  list: () => initialTasks,
  save(tasks, draft, editingId) {
    const id = editingId ?? `TASK-${125 + tasks.length - initialTasks.length}`;
    return [{ ...draft, id }, ...tasks.filter((task) => task.id !== id)];
  },
  rename: (tasks, id, title) =>
    tasks.map((task) => (task.id === id ? { ...task, title } : task)),
  complete: (tasks, ids) =>
    tasks.map((task) =>
      ids.includes(task.id) ? { ...task, status: "done", progress: 100 } : task,
    ),
};
