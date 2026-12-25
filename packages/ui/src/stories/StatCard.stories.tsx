import type { Meta } from "@storybook/react-vite";
import { StatCard } from "../index";
const meta = {
  title: "Data/StatCard",
  component: StatCard,
  parameters: {
    docs: {
      description: {
        component:
          "آمار با مقدار از پیش قالب‌بندی شده؛ تغییرات را علاوه بر رنگ با واژه توصیف کنید.",
      },
    },
  },
  argTypes: {
    label: { description: "نام شاخص" },
    value: { description: "مقدار قابل نمایش" },
    note: { description: "شرح تغییرات" },
    tone: { description: "رنگ یادداشت" },
  },
  args: { label: "پروژه‌های فعال", value: "۸", note: "۲ پروژه در انتظار شروع" },
} satisfies Meta<typeof StatCard>;
export default meta;
export const Default = {};
export const Tones = {
  render: () => (
    <div className="grid gap-4 sm:grid-cols-3">
      {(["muted", "success", "danger"] as const).map((tone, i) => (
        <StatCard
          key={tone}
          label="نتایج بررسی نسخه آزمایشی TaskFlow 2.0 در هفته جاری"
          value="۱۲"
          note={["بدون تغییر", "۳ مورد افزایش", "۴ مورد کاهش"][i]}
          tone={tone}
        />
      ))}
    </div>
  ),
};
