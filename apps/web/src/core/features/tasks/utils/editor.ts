import type { Status } from "../constants/statuses";

export const maxTitleLength = 120;

export function progressForStatus(
  status: Status,
  next: Status,
  progress: string,
) {
  if (next === "done") return "100";
  if (next === "review") return "90";
  return status === "done" ? "0" : progress;
}

export function statusForProgress(status: Status, value: string): Status {
  if (Number(value) === 100) return "done";
  return status === "done" ? "doing" : status;
}
