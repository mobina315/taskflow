"use client";

import { lazy, Suspense } from "react";
import { useRouter } from "next/navigation";
import { Plus } from "lucide-react";
import {
  Button,
  Dialog,
  Sheet,
  DropdownMenu,
  PageHeader,
  Skeleton,
  Spinner,
} from "@taskflow/ui";
import { WorkspaceLayout } from "@/core/layouts/WorkspaceLayout";
import { authService } from "@/core/features/auth/services/authService";
import { ProjectList } from "@/core/features/projects/components/block/ProjectList";
import { MemberList } from "@/core/features/teams/components/block/MemberList";
import { TaskCalendar } from "@/core/features/tasks/components/block/TaskCalendar";
import { countTasks } from "@/core/features/tasks/utils/selectors";
import { DisplaySettings } from "@/core/features/settings/components/block/DisplaySettings";
import { useDisplaySettings } from "@/core/features/settings/hooks/useDisplaySettings";
import formStyles from "@/core/features/shared/components/ui/Form.module.css";
import { useDashboard } from "../../hooks/useDashboard";
import { Overview, ActivityFeed, Deadlines } from "./Panels";
import { TaskPanel } from "./TaskPanel";
import styles from "./Dashboard.module.css";

const TaskEditor = lazy(
  () => import("@/core/features/tasks/components/block/TaskEditor"),
);
const ProjectEditor = lazy(
  () => import("@/core/features/projects/components/block/ProjectEditor"),
);

export function Dashboard() {
  const router = useRouter();
  const {
    team,
    tasks,
    projects,
    activities,
    list,
    calendar,
    deadlines,
    active,
    modal,
    editing,
    showTasks,
    navigate,
    openTask,
    closeModal,
    openProject,
    saveTask,
    saveProject,
    renameTask,
    completeTasks,
  } = useDashboard();
  const { currentUser, members } = team;
  const settings = useDisplaySettings();
  const Panel = modal === "calendar" || modal === "settings" ? Sheet : Dialog;
  const modalTitles = {
    task: editing ? `ویرایش وظیفه · ${editing.id}` : "وظیفه جدید",
    project: "ایجاد پروژه",
    projects: "پروژه‌ها",
    settings: "تنظیمات",
    members: "اعضای تیم",
    calendar: "تقویم موعدها",
  };
  const overlay = modal && (
    <Panel
      key={modal}
      open
      title={modalTitles[modal]}
      onOpenChange={(open) => {
        if (!open) closeModal();
      }}
    >
      {(modal === "task" || modal === "project") && (
        <Suspense
          fallback={
            <div className={formStyles.form}>
              <Spinner label="در حال بارگذاری فرم" />
              <Skeleton />
              <Skeleton />
            </div>
          }
        >
          {modal === "task" ? (
            <TaskEditor
              team={team}
              task={editing}
              project={list.project}
              projects={projects}
              onSave={saveTask}
              onClose={closeModal}
            />
          ) : (
            <ProjectEditor
              projects={projects}
              onSave={saveProject}
              onClose={closeModal}
            />
          )}
        </Suspense>
      )}
      {modal === "settings" && (
        <DisplaySettings {...settings} onClose={closeModal} />
      )}
      {modal === "projects" && (
        <ProjectList
          projects={projects}
          counts={countTasks(tasks, "project")}
          onCreate={openProject}
          onSelect={(project) => showTasks({ project })}
        />
      )}
      {modal === "members" && (
        <MemberList
          members={members}
          counts={countTasks(tasks, "assignee")}
          onSelect={(assignee) => showTasks({ assignee })}
        />
      )}
      {modal === "calendar" && (
        <TaskCalendar calendar={calendar} onOpen={openTask} />
      )}
    </Panel>
  );
  return (
    <WorkspaceLayout
      compact={settings.compact}
      active={active}
      navigate={navigate}
      overlay={overlay}
    >
      <PageHeader
        eyebrow="یکشنبه، ۲۲ آذر ۱۴۰۵"
        title={
          <>
            سلام {currentUser} <span aria-hidden="true"></span>
          </>
        }
        actions={
          <>
            <Button variant="outline" onClick={openProject}>
              <Plus size={16} /> ایجاد پروژه
            </Button>
            <Button onClick={() => openTask()}>
              <Plus size={16} /> وظیفه جدید
            </Button>
          </>
        }
        aside={
          <DropdownMenu
            trigger={
              <button
                className={styles.avatar}
                aria-label={"حساب " + currentUser}
              >
                {currentUser[0]}
              </button>
            }
            items={[
              { label: "وظایف من", onSelect: () => navigate("mine") },
              { label: "تنظیمات", onSelect: () => navigate("settings") },
              {
                label: "خروج از حساب",
                onSelect: () => {
                  void authService
                    .logout()
                    .then(() => router.replace("/login"));
                },
              },
            ]}
          />
        }
      />
      <Overview tasks={tasks} projects={projects} />
      <div className={styles.content}>
        <TaskPanel
          list={list}
          currentUser={currentUser}
          showTasks={showTasks}
          openTask={openTask}
          renameTask={renameTask}
          completeTasks={completeTasks}
        />
        <div className={styles.stack}>
          {settings.showActivity && <ActivityFeed activities={activities} />}
          <Deadlines tasks={deadlines} onOpen={openTask} />
        </div>
      </div>
    </WorkspaceLayout>
  );
}
