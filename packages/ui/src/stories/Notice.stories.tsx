import type { Meta } from "@storybook/react-vite";
import { Notice } from "../index";
const meta = {
  title: "Feedback/Notice",
  component: Notice,
  parameters: {
    docs: {
      description: {
        component:
          "پیام درون‌صفحه‌ای؛ خطاها با نقش alert و بقیه با status اعلام می‌شوند.",
      },
    },
  },
  argTypes: {
    tone: { description: "نوع پیام و میزان فوریت آن" },
    children: { description: "متن قابل خواندن بدون اتکا به رنگ" },
    icon: { description: "نماد تزئینی اختیاری" },
  },
  args: { children: "نسخه جدید گزارش Project-24 در دسترس است." },
} satisfies Meta<typeof Notice>;
export default meta;
export const Default = {};
export const Tones = {
  render: () => (
    <div className="grid max-w-sm gap-4">
      {(["neutral", "info", "warning", "danger", "success"] as const).map(
        (tone) => (
          <Notice tone={tone} key={tone}>
            برای دیدن همه تغییرات ثبت‌شده در نسخه TaskFlow 2.0 فهرست را دوباره
            بررسی کنید.
          </Notice>
        ),
      )}
    </div>
  ),
};
