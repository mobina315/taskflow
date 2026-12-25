import type { Meta } from "@storybook/react-vite";
import { PageHeader, Button, Badge } from "../index";
const meta = {
  title: "Layout/PageHeader",
  component: PageHeader,
  parameters: {
    docs: {
      description: {
        component:
          "عنوان اصلی صفحه؛ فقط یک بار در صفحه استفاده شود. ترتیب کلید Tab براساس کنترل‌های ورودی است.",
      },
    },
  },
  argTypes: {
    title: { description: "عنوان سطح اول" },
    actions: { description: "عملیات اصلی صفحه" },
    aside: { description: "ابزارهای جانبی" },
    eyebrow: { description: "متن تکمیلی بالای عنوان" },
  },
  args: { title: "نمای کلی پروژه‌ها", eyebrow: "فضای کاری TaskFlow" },
} satisfies Meta<typeof PageHeader>;
export default meta;
export const Default = {};
export const Actions = {
  args: {
    title:
      "بررسی آخرین وضعیت تحویل نسخه آزمایشی Project-124 برای همه اعضای تیم طراحی",
    actions: (
      <>
        <Button>ایجاد</Button>
        <Button variant="outline">بازگشت</Button>
      </>
    ),
    aside: <Badge>م</Badge>,
  },
  globals: { viewport: { value: "mobile1" } },
};
