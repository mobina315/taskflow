import type { Meta, StoryObj } from "@storybook/react-vite";
import { FormField, Input, Textarea } from "../index";
import { Stack } from "./Examples";

const meta = {
  title: "Forms/FormField",
  component: FormField,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Pass one labelable control and a unique id. Use the hint for instructions and the error to describe how to correct an invalid value. Check the accessible name and description together.",
      },
    },
  },
  args: {
    id: "field-email",
    label: "ایمیل",
    children: <Input type="email" placeholder="name@example.com" />,
  },
  argTypes: {
    id: {
      description:
        "Unique identifier connecting the label, control and descriptions.",
    },
    label: { description: "Persistent field name." },
    hint: { description: "Optional instructions for completing the field." },
    error: { description: "Actionable feedback for an invalid value." },
    children: {
      control: false,
      description: "A single form control accepting id and ARIA attributes.",
    },
  },
  render: (args) => (
    <Stack>
      <FormField {...args} />
    </Stack>
  ),
} satisfies Meta<typeof FormField>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithHint: Story = {
  args: {
    id: "field-hint",
    hint: "نشانی ایمیلی را وارد کنید که به آن دسترسی دارید.",
  },
};
export const Error: Story = {
  args: {
    id: "field-error",
    hint: "برای مثال: name@example.com",
    error: "نشانی ایمیل معتبر نیست. بخش بعد از @ را بررسی کنید.",
    children: <Input type="email" defaultValue="name@" />,
  },
};
export const Disabled: Story = {
  args: {
    id: "field-disabled",
    children: <Input disabled defaultValue="name@example.com" />,
  },
};
export const LongInstructions: Story = {
  args: {
    id: "field-description",
    label: "توضیحات کامل درباره مشکل نمایش متن فارسی در مرورگر",
    hint: "نام مرورگر، نسخه سیستم‌عامل و مراحلی را که برای مشاهده این مشکل طی کرده‌اید، به ترتیب بنویسید. برای مثال: Firefox 132 در Windows 11.",
    children: <Textarea rows={5} />,
  },
};
