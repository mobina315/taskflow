import type { Meta } from "@storybook/react-vite";
import { useState } from "react";
import { FilterGroup } from "../index";
const options = [
  { label: "همه", value: "all" },
  { label: "در انتظار بازبینی نسخه TaskFlow 2.0", value: "review" },
];
const meta = {
  title: "Navigation/FilterGroup",
  component: FilterGroup,
  parameters: {
    docs: {
      description: {
        component:
          "دکمه‌های فیلتر با انتخاب تکی و aria-pressed؛ با فاصله یا Enter فعال می‌شوند.",
      },
    },
  },
  argTypes: {
    value: { description: "فیلتر فعال" },
    label: { description: "نام گروه برای صفحه‌خوان" },
    options: { description: "فهرست برچسب‌ها و مقدارهای یکتا" },
    onChange: { description: "اعلام مقدار انتخاب‌شده" },
  },
  args: { options, value: "all", label: "فیلتر نتایج", onChange: () => {} },
} satisfies Meta<typeof FilterGroup>;
export default meta;
function Preview() {
  const [value, setValue] = useState("all");
  return <FilterGroup {...meta.args} value={value} onChange={setValue} />;
}
export const Default = { render: () => <Preview /> };
export const Compact = {
  ...Default,
  globals: { viewport: { value: "mobile1" } },
};
