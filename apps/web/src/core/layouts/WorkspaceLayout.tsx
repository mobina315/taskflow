import type { ReactNode } from "react";
import { Sidebar } from "@taskflow/ui";
import {
  navigation,
  type Destination,
} from "@/core/features/dashboard/constants/navigation";
import styles from "./WorkspaceLayout.module.css";

interface WorkspaceLayoutProps {
  active: Destination;
  navigate: (key: Destination) => void;
  compact: boolean;
  children: ReactNode;
  overlay: ReactNode;
}
export function WorkspaceLayout({
  active,
  navigate,
  compact,
  children,
  overlay,
}: WorkspaceLayoutProps) {
  return (
    <div dir="rtl" lang="fa" className={styles.app} data-compact={compact}>
      <Sidebar<Destination>
        label="منوی اصلی"
        active={active}
        onSelect={navigate}
        items={navigation.map(({ key, label, icon: Icon }) => ({
          key,
          label,
          icon: <Icon size={18} />,
        }))}
        brand={
          <bdi dir="ltr">
            Task<span className="text-selected-border">Flow</span>
          </bdi>
        }
        header={
          <>
            <small className="block mb-1 text-xs text-on-brand/85">
              فضای کاری
            </small>
            <strong className="text-base">تیم محصول</strong>
          </>
        }
        footer="مدیریت شفاف کارها، از شروع تا تحویل."
      />
      <main className={styles.main}>{children}</main>
      {overlay}
    </div>
  );
}
