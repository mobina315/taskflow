import { useState, type FormEvent } from "react";
import { normalize } from "@/core/features/shared/utils/persian";
import type { Task, TaskDraft } from "../types/task";
import type { Status } from "../constants/statuses";
import { progressForStatus, statusForProgress } from "../utils/editor";

export function useTaskEditor(
  task: Task | undefined,
  onSave: (draft: TaskDraft) => void,
) {
  const [status, setStatus] = useState<Status>(task?.status ?? "doing");
  const [progress, setProgress] = useState(String(task?.progress ?? 0));
  const [due, setDue] = useState(task?.due ?? "");
  const [error, setError] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const title = String(data.get("title")).trim();
    if (!normalize(title)) return setError("عنوان وظیفه را وارد کنید.");
    onSave({
      title,
      project: String(data.get("project")),
      assignee: String(data.get("assignee")),
      description: String(data.get("description")).trim(),
      due,
      status,
      progress: Number(progress),
    });
  }

  function changeStatus(next: Status) {
    setStatus(next);
    setProgress(progressForStatus(status, next, progress));
  }

  function changeProgress(value: string) {
    setProgress(value);
    setStatus(statusForProgress(status, value));
  }

  return {
    status,
    progress,
    due,
    setDue,
    error,
    setError,
    submit,
    changeStatus,
    changeProgress,
  };
}
