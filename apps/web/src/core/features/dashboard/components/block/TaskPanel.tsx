import { Search } from "lucide-react";
import {
  Button,
  Card,
  FilterGroup,
  Heading,
  SearchInput,
  Text,
  Tooltip,
} from "@taskflow/ui";
import { numberFa } from "@/core/features/shared/utils/persian";
import { TaskTable } from "@/core/features/tasks/components/block/TaskTable";
import {
  statuses,
  statusKeys,
  type Status,
} from "@/core/features/tasks/constants/statuses";
import type { useDashboard } from "../../hooks/useDashboard";
import { scopeTitle } from "../../utils/scopeTitle";
import styles from "./Dashboard.module.css";

type TaskPanelProps = Pick<
  ReturnType<typeof useDashboard>,
  "list" | "showTasks" | "openTask" | "renameTask" | "completeTasks"
> & { currentUser: string };
export function TaskPanel({
  list,
  currentUser,
  showTasks,
  openTask,
  renameTask,
  completeTasks,
}: TaskPanelProps) {
  const {
    scope,
    isRecent,
    visible,
    filter,
    setFilter,
    query,
    setQuery,
    search,
    focusSearch,
  } = list;
  return (
    <Card className={styles.panel}>
      <div className={styles.panelHead}>
        <div>
          <Heading level={2} size="lg">
            {scopeTitle(scope, currentUser)}
          </Heading>
          <Text size="xs" tone="muted">
            {isRecent
              ? "نمای کلی فعالیت‌های پروژه‌ها"
              : `${numberFa(visible.length)} وظیفه`}
          </Text>
        </div>
        <div className={styles.actions}>
          {isRecent && (
            <Tooltip label="جستجو در همه وظایف">
              <Button
                variant="ghost"
                size="icon"
                aria-label="جستجوی وظایف"
                onClick={focusSearch}
              >
                <Search size={18} />
              </Button>
            </Tooltip>
          )}
          <Button
            variant="outline"
            onClick={() => showTasks(isRecent ? "all" : "recent")}
          >
            {isRecent ? "مشاهده همه" : "بازگشت"}
          </Button>
        </div>
      </div>
      {!isRecent && (
        <div ref={search} className={styles.search}>
          <SearchInput
            value={query}
            onValueChange={setQuery}
            placeholder="جستجوی عنوان، شناسه، پروژه یا مسئول"
            aria-label="جستجوی وظایف"
          />
        </div>
      )}
      <div className="mb-4">
        <FilterGroup<Status | "all">
          label="وضعیت وظیفه"
          options={[
            { value: "all", label: "همه" },
            ...statusKeys.map((value) => ({
              value,
              label: statuses[value].label,
            })),
          ]}
          value={filter}
          onChange={setFilter}
        />
      </div>
      <TaskTable
        key={JSON.stringify([scope, filter, query])}
        tasks={visible}
        onOpen={openTask}
        expanded={!isRecent}
        onRename={renameTask}
        onComplete={completeTasks}
      />
    </Card>
  );
}
