import { useState } from "react";
import { taskService } from "../services/taskService";
import type { TaskDraft } from "../types/task";

export function useTasks() {
  const [tasks, setTasks] = useState(taskService.list);

  function save(draft: TaskDraft, id?: string) {
    setTasks((previous) => taskService.save(previous, draft, id));
  }

  function rename(id: string, title: string) {
    setTasks((previous) => taskService.rename(previous, id, title));
  }

  function complete(ids: string[]) {
    setTasks((previous) => taskService.complete(previous, ids));
  }

  return { tasks, save, rename, complete };
}
