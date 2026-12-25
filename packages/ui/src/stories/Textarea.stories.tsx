import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { FormField, Textarea } from "../index";
import { Stack } from "./Examples";

const meta = {
  title: "Forms/Textarea",
  component: Textarea,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Use a persistent label for multiline input. Describe any length limit or formatting requirements before the user starts typing.",
      },
    },
  },
  args: { rows: 4, placeholder: "توضیحات را بنویسید…" },
  argTypes: {
    rows: {
      control: { type: "number", min: 1 },
      description: "Initial height in lines.",
    },
    placeholder: { description: "Example shown when empty." },
    defaultValue: {
      description: "Initial uncontrolled text, including line breaks.",
    },
    value: {
      control: false,
      description: "Current text supplied by the parent.",
    },
    onChange: { description: "Native textarea change event." },
    disabled: { description: "Prevents focus and editing." },
    readOnly: { description: "Keeps the text selectable but not editable." },
  },
  decorators: [
    (Story) => (
      <Stack>
        <Story />
      </Stack>
    ),
  ],
} satisfies Meta<typeof Textarea>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Uncontrolled: Story = {
  args: {
    defaultValue:
      "این متن طولانی برای بررسی شکستن خطوط در صفحه‌های کوچک و نمایش هم‌زمان عبارت‌های فارسی و انگلیسی نوشته شده است.\nشماره پیگیری: REF-2026-12345",
  },
  render: (args) => (
    <FormField id="textarea-notes" label="یادداشت">
      <Textarea {...args} />
    </FormField>
  ),
};
export const Controlled: Story = {
  render: function ControlledTextarea(args) {
    const [value, setValue] = useState("");
    return (
      <FormField
        id="textarea-controlled"
        label="پیام"
        hint={`${value.length} از ۲۰۰ نویسه`}
      >
        <Textarea
          {...args}
          maxLength={200}
          value={value}
          onChange={(event) => setValue(event.currentTarget.value)}
        />
      </FormField>
    );
  },
};
export const Disabled: Story = {
  args: { disabled: true },
  render: (args) => (
    <FormField id="textarea-disabled" label="یادداشت">
      <Textarea {...args} />
    </FormField>
  ),
};
export const ReadOnly: Story = {
  args: { readOnly: true, defaultValue: "این پیام فقط برای خواندن است." },
  render: (args) => (
    <FormField id="textarea-readonly" label="پیام">
      <Textarea {...args} />
    </FormField>
  ),
};
export const Error: Story = {
  render: (args) => (
    <FormField id="textarea-error" label="پیام" error="پیام نباید خالی باشد.">
      <Textarea {...args} />
    </FormField>
  ),
};
