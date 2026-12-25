import { useState } from "react";
import {
  Badge,
  Button,
  DataTable,
  Progress,
  type DataColumn,
} from "@taskflow/ui";
import {
  formatDue,
  normalize,
  numberFa,
} from "@/core/features/shared/utils/persian";
import type { Task } from "../../types/task";
import { statuses } from "../../constants/statuses";
import { maxTitleLength } from "../../utils/editor";
import styles from "./TaskTable.module.css";

interface TaskTableProps {
  tasks: readonly Task[];
  expanded: boolean;
  onOpen: (task: Task) => void;
  onRename: (task: Task, title: string) => void;
  onComplete: (ids: string[]) => void;
}
const collator = new Intl.Collator("fa", { numeric: true });
export function TaskTable({
  tasks,
  onOpen,
  expanded,
  onRename,
  onComplete,
}: TaskTableProps) {
  const [selection, setSelection] = useState<string[]>([]);
  const columns: DataColumn<Task>[] = [
    {
      id: "title",
      header: "عنوان وظیفه",
      value: (task) => task.title,
      compare: (a, b) => collator.compare(a.title, b.title),
      edit: expanded
        ? {
            validate: (value) =>
              !normalize(value) || value.trim().length > maxTitleLength
                ? "عنوان باید بین ۱ تا ۱۲۰ نویسه باشد."
                : undefined,
            save: (value, task) => onRename(task, value.trim()),
          }
        : undefined,
      render: (task) => (
        <button
          type="button"
          data-title
          className={styles.open}
          onClick={() => onOpen(task)}
        >
          <bdi>{task.title}</bdi>
          <bdi className={styles.id} dir="ltr">
            {task.id}
          </bdi>
        </button>
      ),
    },
    { id: "project", header: "پروژه", value: (t) => t.project },
    {
      id: "assignee",
      header: "مسئول",
      value: (t) => t.assignee,
      render: (t) => (
        <span className={styles.person}>
          <span aria-hidden="true" className={styles.avatar}>
            {t.assignee[0]}
          </span>
          {t.assignee}
        </span>
      ),
    },
    {
      id: "status",
      header: "وضعیت",
      value: (t) => statuses[t.status].label,
      render: (t) => (
        <Badge tone={statuses[t.status].tone} dot>
          {statuses[t.status].label}
        </Badge>
      ),
    },
    {
      id: "progress",
      header: "پیشرفت",
      value: (t) => t.progress,
      render: (t) => (
        <div className={styles.progress}>
          <Progress value={t.progress} aria-label={"پیشرفت " + t.title} />
        </div>
      ),
    },
    {
      id: "due",
      header: "موعد",
      value: (t) => t.due,
      render: (t) => <time dateTime={t.due}>{formatDue(t.due)}</time>,
    },
  ];
  return (
    <>
      {selection.length > 0 && (
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <Button
            size="sm"
            onClick={() => {
              onComplete(selection);
              setSelection([]);
            }}
          >
            تکمیل {numberFa(selection.length)} وظیفه
          </Button>
          <Button variant="outline" size="sm" onClick={() => setSelection([])}>
            لغو انتخاب
          </Button>
        </div>
      )}
      <DataTable
        label="وظایف"
        data={tasks}
        getRowId={(t) => t.id}
        columns={
          expanded ? columns : columns.map((c) => ({ ...c, sortable: false }))
        }
        className={styles.table}
        selectable={expanded}
        selection={selection}
        onSelectionChange={setSelection}
        paginate={expanded}
        emptyMessage="وظیفه‌ای پیدا نشد."
      />
    </>
  );
}
