import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Check,
  Pencil,
  Plus,
} from "lucide-react";
import { Card, Heading, Text, StatCard, ListRow } from "@taskflow/ui";
import type { Project } from "@/core/features/projects/types/project";
import type { Task } from "@/core/features/tasks/types/task";
import { formatDue, numberFa } from "@/core/features/shared/utils/persian";
import type { Activity } from "../../types/activity";
import { overviewStats } from "../../utils/overview";
import styles from "./Dashboard.module.css";

export function Overview({
  tasks,
  projects,
}: {
  tasks: Task[];
  projects: Project[];
}) {
  const stats = overviewStats(tasks, projects);
  return (
    <section aria-label="خلاصه وضعیت" className={styles.stats}>
      {stats.map(({ label, value, note, up, down }) => (
        <StatCard
          key={label}
          label={label}
          value={numberFa(value)}
          tone={up ? "success" : down ? "danger" : "muted"}
          note={
            <>
              {up && <ArrowUp size={14} aria-label="افزایش" />}
              {down && <ArrowDown size={14} aria-label="کاهش" />} {note}
            </>
          }
        />
      ))}
    </section>
  );
}

const marks = { done: Check, review: ArrowUpRight, add: Plus, edit: Pencil };

export function ActivityFeed({ activities }: { activities: Activity[] }) {
  return (
    <Card className={styles.panel}>
      <div className={styles.panelHead}>
        <Heading level={2} size="lg">
          فعالیت‌های اخیر
        </Heading>
        <Text as="span" size="xs" tone="muted">
          امروز
        </Text>
      </div>
      <div className={styles.feed}>
        {activities.map(({ id, actor, message, time, mark }) => {
          const Icon = marks[mark];
          return (
            <div className={styles.activity} key={id}>
              <span className={styles.mark}>
                <Icon size={16} aria-hidden="true" />
              </span>
              <div>
                <Text size="xs">
                  <strong>{actor}</strong> {message}
                </Text>
                <Text as="small" size="xs" tone="muted">
                  {time}
                </Text>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}

const shortTitles = new Map([
  ["طراحی ساختار صفحه داشبورد", "طراحی داشبورد"],
  ["بازبینی کامپوننت فرم", "بازبینی فرم"],
]);

export function Deadlines({
  tasks,
  onOpen,
}: {
  tasks: Task[];
  onOpen: (task: Task) => void;
}) {
  return (
    <Card className={styles.panel}>
      <div className={styles.panelHead}>
        <Heading level={2} size="lg">
          موعدهای نزدیک
        </Heading>
        <Text as="span" size="xs" tone="muted">
          {numberFa(tasks.length)} مورد
        </Text>
      </div>
      {tasks.map((task) => (
        <ListRow type="button" key={task.id} onClick={() => onOpen(task)}>
          <bdi>{shortTitles.get(task.title) ?? task.title}</bdi>
          <time dateTime={task.due}>{formatDue(task.due)}</time>
        </ListRow>
      ))}
      {!tasks.length && (
        <Text size="sm" tone="muted">
          موعدی باقی نمانده است.
        </Text>
      )}
    </Card>
  );
}
