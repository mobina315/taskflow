import type { ReactNode } from "react";
import { CheckCircle2 } from "lucide-react";
import { Heading, Text } from "@taskflow/ui";
import { BrandLogo } from "@/core/features/shared/components/ui/BrandLogo";
import styles from "./AuthLayout.module.css";

const features = [
  "پروژه‌ها و وظایف تیم را در یک جا ببینید.",
  "پیشرفت کارها را شفاف و به‌روز نگه دارید.",
  "دسترسی اعضای هر سازمان را مدیریت کنید.",
];

export function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <div className={styles.content}>{children}</div>
      </main>
      <aside className={styles.brand}>
        <BrandLogo className="w-fit text-2xl font-bold text-on-brand" />
        <div className={styles.brandBody}>
          <Text
            as="span"
            size="xs"
            className="w-fit rounded-full bg-on-brand/10 px-3 py-1 font-semibold text-cream"
          >
            مدیریت پروژه و وظایف تیم
          </Text>
          <Heading level={2} size="3xl" className="text-cream">
            کار تیم را شفاف و هم‌راستا نگه دارید.
          </Heading>
          <Text as="p" className="text-on-brand/80">
            TaskFlow فضای مشترکی برای پروژه‌ها، وظایف و همکاری روزمره تیم شماست.
          </Text>
          <ul className={styles.features}>
            {features.map((feature) => (
              <li key={feature}>
                <CheckCircle2 size={18} aria-hidden />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
        <Text as="p" size="xs" className={styles.brandFooter}>
          مدیریت شفاف کارها، از شروع تا تحویل.
        </Text>
      </aside>
    </div>
  );
}
