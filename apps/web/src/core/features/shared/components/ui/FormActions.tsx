import { Button } from "@taskflow/ui";
import styles from "./Form.module.css";

export function FormActions({
  onClose,
  label,
}: {
  onClose: () => void;
  label: string;
}) {
  return (
    <div className={styles.formActions}>
      <Button type="submit">{label}</Button>
      <Button type="button" variant="outline" onClick={onClose}>
        انصراف
      </Button>
    </div>
  );
}
