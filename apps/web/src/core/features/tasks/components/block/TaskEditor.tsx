import {
  JalaliDateInput,
  FormField,
  Input,
  Select,
  Textarea,
} from "@taskflow/ui";
import { formatDue } from "@/core/features/shared/utils/persian";
import type { TeamDirectory } from "@/core/features/teams/services/teamService";
import type { Task, TaskDraft } from "../../types/task";
import { statuses, statusKeys, type Status } from "../../constants/statuses";
import { useTaskEditor } from "../../hooks/useTaskEditor";
import { maxTitleLength } from "../../utils/editor";
import type { Project } from "@/core/features/projects/types/project";
import { FormActions } from "@/core/features/shared/components/ui/FormActions";
import styles from "@/core/features/shared/components/ui/Form.module.css";

interface TaskEditorProps {
  projects: Project[];
  team: TeamDirectory;
  task?: Task;
  project?: string;
  onSave: (task: TaskDraft) => void;
  onClose: () => void;
}
export default function TaskEditor({
  task,
  project,
  projects,
  team: { currentUser, members },
  onSave,
  onClose,
}: TaskEditorProps) {
  const {
    status,
    progress,
    due,
    setDue,
    error,
    setError,
    submit,
    changeStatus,
    changeProgress,
  } = useTaskEditor(task, onSave);
  return (
    <form className={styles.form} onSubmit={submit}>
      <FormField id="task-title" label="عنوان وظیفه" error={error || undefined}>
        <Input
          name="title"
          dir="auto"
          required
          maxLength={maxTitleLength}
          defaultValue={task?.title}
          onChange={() => setError("")}
        />
      </FormField>
      <div className={styles.fields}>
        <FormField id="task-project" label="پروژه">
          <Select name="project" defaultValue={task?.project ?? project}>
            {projects.map(({ name }) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </Select>
        </FormField>
        <FormField id="task-assignee" label="مسئول">
          <Select name="assignee" defaultValue={task?.assignee ?? currentUser}>
            {members.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </Select>
        </FormField>
        <FormField id="task-status" label="وضعیت">
          <Select
            value={status}
            onChange={(event) => changeStatus(event.target.value as Status)}
          >
            {statusKeys.map((key) => (
              <option key={key} value={key}>
                {statuses[key].label}
              </option>
            ))}
          </Select>
        </FormField>
        <FormField id="task-progress" label="درصد پیشرفت">
          <Input
            type="number"
            required
            min={0}
            max={100}
            value={progress}
            onChange={(event) => changeProgress(event.target.value)}
          />
        </FormField>
      </div>
      <FormField
        id="task-due"
        label="موعد"
        hint={due ? formatDue(due) : "تاریخ شمسی را وارد یا انتخاب کنید."}
      >
        <JalaliDateInput required value={due} onChange={setDue} />
      </FormField>
      <FormField id="task-description" label="توضیحات (اختیاری)">
        <Textarea
          name="description"
          dir="auto"
          rows={3}
          defaultValue={task?.description}
        />
      </FormField>
      <FormActions
        label={task ? "ذخیره تغییرات" : "ایجاد وظیفه"}
        onClose={onClose}
      />
    </form>
  );
}
