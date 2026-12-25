import { useState } from "react";
import { useProjects } from "@/core/features/projects/hooks/useProjects";
import type { Project } from "@/core/features/projects/types/project";
import { numberFa } from "@/core/features/shared/utils/persian";
import { useTaskFilter } from "@/core/features/tasks/hooks/useTaskFilter";
import { useTasks } from "@/core/features/tasks/hooks/useTasks";
import type { Scope, Task, TaskDraft } from "@/core/features/tasks/types/task";
import { selectDeadlines } from "@/core/features/tasks/utils/selectors";
import { teamService } from "@/core/features/teams/services/teamService";
import type { Destination, Modal } from "../constants/navigation";
import { useActivity } from "./useActivity";

export function useDashboard() {
  const team = teamService.getDirectory();
  const { currentUser } = team;
  const { tasks, save, rename, complete } = useTasks();
  const { projects, createProject, activateProject } = useProjects();
  const { activities, record } = useActivity(currentUser);
  const list = useTaskFilter(tasks);
  const { project, assignee } = list;
  const [modal, setModal] = useState<Modal | null>(null);
  const [editing, setEditing] = useState<Task>();
  const active: Destination = project
    ? "projects"
    : assignee === currentUser
      ? "mine"
      : assignee
        ? "members"
        : "dashboard";
  function closeModal() {
    setModal(null);
  }

  function showTasks(next: Scope) {
    list.resetScope(next);
    closeModal();
    window.scrollTo({ top: 0 });
  }

  function navigate(key: Destination) {
    if (key === "dashboard") showTasks("recent");
    else if (key === "mine") showTasks({ assignee: currentUser });
    else setModal(key);
  }

  function openTask(task?: Task) {
    setEditing(task);
    setModal("task");
  }

  function saveProject(item: Project) {
    createProject(item);
    record(`پروژه «${item.name}» را ایجاد کرد.`, "add");
    showTasks({ project: item.name });
  }

  function saveTask(item: TaskDraft) {
    save(item, editing?.id);
    activateProject(item.project);
    record(
      `وظیفه «${item.title}» را ${editing ? "ویرایش" : "ایجاد"} کرد.`,
      editing ? "edit" : "add",
    );
    if (editing) setModal(null);
    else showTasks("recent");
  }

  function renameTask(task: Task, title: string) {
    rename(task.id, title);
    record(`عنوان «${title}» را ویرایش کرد.`, "edit");
  }

  function completeTasks(ids: string[]) {
    complete(ids);
    record(`${numberFa(ids.length)} وظیفه را تکمیل کرد.`, "edit");
  }

  return {
    team,
    tasks,
    projects,
    activities,
    list,
    ...selectDeadlines(tasks),
    active,
    modal,
    editing,
    showTasks,
    navigate,
    openTask,
    closeModal,
    openProject: () => setModal("project"),
    saveTask,
    saveProject,
    renameTask,
    completeTasks,
  };
}
