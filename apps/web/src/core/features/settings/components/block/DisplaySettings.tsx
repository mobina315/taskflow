import { Info } from "lucide-react";
import { Button, Label, Switch, Separator, Popover, Text } from "@taskflow/ui";
import styles from "@/core/features/shared/components/ui/Form.module.css";
import type { useDisplaySettings } from "../../hooks/useDisplaySettings";

export function DisplaySettings({
  showActivity,
  setShowActivity,
  compact,
  setCompact,
  onClose,
}: ReturnType<typeof useDisplaySettings> & { onClose: () => void }) {
  return (
    <div className={styles.form}>
      <div className={styles.choice}>
        <Switch
          id="activities"
          checked={showActivity}
          onChange={(event) => setShowActivity(event.target.checked)}
        />
        <Label htmlFor="activities">نمایش فعالیت‌های اخیر</Label>
      </div>
      <Separator />
      <Popover
        label="راهنمای نمایش"
        trigger={
          <Button className="justify-self-start" variant="ghost" size="sm">
            <Info size={16} />
            راهنمای نمایش
          </Button>
        }
      >
        <Text>
          در حالت فشرده فاصله بین ردیف‌ها کمتر می‌شود. این تنظیمات تا بارگذاری
          دوباره صفحه فعال می‌مانند.
        </Text>
      </Popover>
      <div className={styles.choice}>
        <Switch
          id="compact"
          checked={compact}
          onChange={(event) => setCompact(event.target.checked)}
        />
        <Label htmlFor="compact">نمایش فشرده جدول وظایف</Label>
      </div>
      <Button onClick={onClose}>بستن تنظیمات</Button>
    </div>
  );
}
