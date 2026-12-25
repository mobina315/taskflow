import { Checkbox, FormField, Input, Label } from "@taskflow/ui";
import { useProjectEditor } from "../../hooks/useProjectEditor";
import type { Project } from "@/core/features/projects/types/project";
import { FormActions } from "@/core/features/shared/components/ui/FormActions";
import styles from "@/core/features/shared/components/ui/Form.module.css";

interface ProjectEditorProps {
  projects: Project[];
  onSave: (project: Project) => void;
  onClose: () => void;
}
export default function ProjectEditor({
  projects,
  onSave,
  onClose,
}: ProjectEditorProps) {
  const { pending, setPending, error, setError, submit } = useProjectEditor(
    projects,
    onSave,
  );
  return (
    <form className={styles.form} onSubmit={submit}>
      <FormField id="project-name" label="نام پروژه" error={error || undefined}>
        <Input
          required
          name="name"
          maxLength={64}
          dir="auto"
          onChange={() => setError("")}
        />
      </FormField>
      <div className={styles.choice}>
        <Checkbox
          id="pending"
          checked={pending}
          onChange={(event) => setPending(event.target.checked)}
        />
        <Label htmlFor="pending">پروژه در انتظار شروع است</Label>
      </div>
      <FormActions label="ایجاد پروژه" onClose={onClose} />
    </form>
  );
}
