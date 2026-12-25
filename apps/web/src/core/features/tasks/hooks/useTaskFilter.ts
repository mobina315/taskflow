import { useState, useRef } from "react";
import type { Task, Scope } from "../types/task";
import type { Status } from "../constants/statuses";
import { selectTasks } from "../utils/selectors";

export function useTaskFilter(tasks: Task[]) {
  const [scope, setScope] = useState<Scope>("recent");
  const [filter, setFilter] = useState<Status | "all">("all");
  const [query, setQuery] = useState("");
  const search = useRef<HTMLDivElement>(null);
  function resetScope(next: Scope) {
    setScope(next);
    setQuery("");
    setFilter("all");
  }

  function focusSearch() {
    setScope("all");
    requestAnimationFrame(() =>
      search.current?.querySelector("input")?.focus(),
    );
  }

  return {
    ...selectTasks(tasks, scope, filter, query),
    scope,
    filter,
    query,
    setFilter,
    setQuery,
    resetScope,
    search,
    focusSearch,
  };
}
