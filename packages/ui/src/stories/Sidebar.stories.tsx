import type { Meta } from "@storybook/react-vite";
import { useState } from "react";
import { Sidebar } from "../index";
const items = [
  { key: "home", label: "خانه", icon: "⌂" },
  { key: "reports", label: "گزارش‌های TaskFlow", icon: "≡", badge: "۳" },
];
const meta = {
  title: "Navigation/Sidebar",
  component: Sidebar,
  parameters: {
    docs: {
      description: {
        component:
          "منوی واکنش‌گرا؛ مورد فعال با aria-current مشخص می‌شود. برای حرکت Tab و برای انتخاب Enter را بزنید.",
      },
    },
  },
  argTypes: {
    active: { description: "کلید گزینه جاری" },
    items: { description: "گزینه‌ها با کلید یکتا و برچسب دسترس‌پذیر" },
    onSelect: { description: "اعلام کلید انتخاب‌شده" },
  },
  args: {
    items,
    label: "منوی اصلی",
    active: "home",
    onSelect: () => {},
    brand: "TaskFlow",
    header: "تیم محصول",
    footer: "همه فعالیت‌های این هفته در یک نگاه",
  },
} satisfies Meta<typeof Sidebar>;
export default meta;
function Preview() {
  const [key, setKey] = useState("home");
  return (
    <div className="max-w-72">
      <Sidebar {...meta.args} active={key} onSelect={setKey} />
    </div>
  );
}
export const Default = { render: () => <Preview /> };
export const Compact = {
  ...Default,
  globals: { viewport: { value: "mobile1" } },
};
