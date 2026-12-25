import { useState } from "react";
import {
  Button,
  Heading,
  JalaliDatePicker,
  ListRow,
  Notice,
} from "@taskflow/ui";
import { formatDue } from "@/core/features/shared/utils/persian";
import type { Task } from "../../types/task";

export function TaskCalendar({
  calendar,
  onOpen,
}: {
  calendar: Task[];
  onOpen: (task: Task) => void;
}) {
  const [calendarDay, setCalendarDay] = useState("");
  const matches = calendar.filter((t) => !calendarDay || t.due === calendarDay);
  return (
    <div className="grid gap-4">
      <JalaliDatePicker value={calendarDay} onChange={setCalendarDay} />
      <div className="flex justify-between items-center">
        <Heading size="md">
          {calendarDay ? formatDue(calendarDay) : "همه موعدها"}
        </Heading>
        {calendarDay && (
          <Button
            size="sm"
            variant="outline"
            onClick={() => setCalendarDay("")}
          >
            همه موعدها
          </Button>
        )}
      </div>
      <div>
        {matches.map((task) => (
          <ListRow key={task.id} onClick={() => onOpen(task)}>
            <bdi>{task.title}</bdi>
            <time dateTime={task.due}>{formatDue(task.due)}</time>
          </ListRow>
        ))}
      </div>
      {!matches.length && <Notice>موعدی برای نمایش وجود ندارد.</Notice>}
    </div>
  );
}
