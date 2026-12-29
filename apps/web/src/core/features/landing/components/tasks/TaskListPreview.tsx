import { CalendarDays } from "lucide-react";
import { Badge, Card, Heading } from "@taskflow/ui";
import { tasksContent } from "../../data/landing.data";

export function TaskListPreview() {
  return (
    <Card className="p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Heading level={3} size="lg">
          {tasksContent.previewTitle}
        </Heading>
        <span className="flex items-center gap-1.5 text-xs text-secondary-text">
          <CalendarDays size={14} aria-hidden />
          {tasksContent.previewPeriod}
        </span>
      </div>
      <div className="mt-4 grid gap-2">
        {tasksContent.rows.map((row) => (
          <div
            key={row.title}
            className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-border bg-surface-soft px-4 py-3"
          >
            <div className="min-w-0">
              <span className="block text-sm font-medium">{row.title}</span>
              <span className="block text-xs text-secondary-text">
                {row.project}
              </span>
            </div>
            <Badge tone={row.tone}>{row.status}</Badge>
          </div>
        ))}
      </div>
    </Card>
  );
}
