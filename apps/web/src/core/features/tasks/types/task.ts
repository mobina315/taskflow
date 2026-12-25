import type { Status } from "../constants/statuses";

export interface Task {
  id: string;
  title: string;
  project: string;
  assignee: string;
  status: Status;
  progress: number;
  due: string;
  description?: string;
}

export type TaskDraft = Omit<Task, "id">;
export type Scope =
  "recent" | "all" | { project: string } | { assignee: string };
