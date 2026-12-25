import { describe, expect, it } from "vitest";
import { projectService } from "@/core/features/projects/services/projectService";
import { validateProject } from "@/core/features/projects/utils/validateProject";
import { taskService } from "@/core/features/tasks/services/taskService";
import {
  selectDeadlines,
  selectTasks,
} from "@/core/features/tasks/utils/selectors";
import {
  progressForStatus,
  statusForProgress,
} from "@/core/features/tasks/utils/editor";
import { teamService } from "@/core/features/teams/services/teamService";
import { activityService } from "./services/activityService";
import { overviewStats } from "./utils/overview";

const tasks = taskService.list();
const projects = projectService.list();
const { currentUser } = teamService.getDirectory();

describe("dashboard snapshot", () => {
  it("counts the entire workspace, not just the recent table", () => {
    expect(tasks).toHaveLength(61);
    expect(overviewStats(tasks, projects).map((stat) => stat.value)).toEqual([
      8, 24, 6, 31,
    ]);
    expect(
      selectTasks(tasks, { assignee: currentUser }, "all", "").visible,
    ).toHaveLength(21);
  });

  it("limits recent results before applying status and normalizes Persian search", () => {
    expect(
      selectTasks(tasks, "recent", "doing", "").visible.map((t) => t.id),
    ).toEqual(["TASK-124", "TASK-115"]);
    expect(selectTasks(tasks, "all", "all", "task- ۱۱۴").visible).toEqual([
      tasks[4],
    ]);
    expect(
      selectTasks(tasks, { project: "TaskFlow" }, "all", "task-۱۱۴").visible,
    ).toEqual([]);
  });

  it("sorts the calendar but preserves list order in the nearest panel", () => {
    const { calendar, deadlines } = selectDeadlines(tasks);
    expect(calendar.every((task) => task.status !== "done")).toBe(true);
    expect(calendar.slice(0, 3).map((t) => t.id)).toEqual([
      "TASK-121",
      "TASK-124",
      "TASK-114",
    ]);
    expect(deadlines.map((t) => t.id)).toEqual([
      "TASK-124",
      "TASK-121",
      "TASK-114",
    ]);
  });
});

describe("in-memory operations", () => {
  it("rejects equivalent names and activates only the chosen pending project", () => {
    expect(validateProject(" وب سايت ", projects)).toBeTruthy();
    expect(validateProject(" ‌ ", projects)).toBeTruthy();
    const item = { name: "جدید", pending: true };
    expect(validateProject(item.name, projects)).toBeUndefined();
    const pending = projectService.create(projects, item);
    const active = projectService.activate(pending, item.name);
    expect(active[0].pending).toBe(false);
    expect(active.slice(1)).toEqual(projects);
    expect(pending[0].pending).toBe(true);
  });

  it("prepends new tasks and full edits without reordering inline changes", () => {
    const created = taskService.save(tasks, { ...tasks[0], title: "جدید" });
    expect(created[0].id).toBe("TASK-125");
    const { id, ...draft } = tasks[3];
    const renamed = taskService.rename(created, id, "ویرایش");
    expect(renamed[4]).toMatchObject({ id, title: "ویرایش" });
    const edited = taskService.save(renamed, draft, id);
    expect(edited[0]).toEqual(tasks[3]);
    expect(edited).toHaveLength(62);
    expect(taskService.save(edited, draft)[0].id).toBe("TASK-126");
  });

  it("completes only selected tasks without changing the seed", () => {
    const result = taskService.complete(tasks, [tasks[0].id, tasks[3].id]);
    for (const index of [0, 3])
      expect(result[index]).toMatchObject({ status: "done", progress: 100 });
    expect(result[1]).toEqual(tasks[1]);
    expect(taskService.list()[0].progress).toBe(65);
  });

  it("retains the editor's directional progress and status transitions", () => {
    expect(progressForStatus("doing", "review", "30")).toBe("90");
    expect(progressForStatus("review", "doing", "90")).toBe("90");
    expect(progressForStatus("done", "doing", "100")).toBe("0");
    expect(progressForStatus("doing", "done", "20")).toBe("100");
    expect(statusForProgress("review", "80")).toBe("review");
    expect(statusForProgress("doing", "100")).toBe("done");
    expect(statusForProgress("done", "80")).toBe("doing");
  });

  it("records one activity at the front and keeps just the latest three", () => {
    const initial = activityService.list();
    const next = activityService.record(initial, {
      actor: currentUser,
      message: "ویرایش",
      mark: "edit",
      time: "۱۲:۰۰",
    });
    expect(next.map((entry) => entry.id)).toEqual([4, 3, 2]);
    expect(initial[0].id).toBe(3);
  });
});
