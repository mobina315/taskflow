import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { FormField, Input } from "../index";
import { Stack } from "./Examples";

const meta = {
  title: "Forms/Input",
  component: Input,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Use a persistent label. A placeholder is an example, not a name. Associate instructions and validation messages with FormField.",
      },
    },
  },
  args: { placeholder: "مثلاً نگار" },
  argTypes: {
    placeholder: { description: "Example shown while the input is empty." },
    defaultValue: { description: "Initial value for an uncontrolled field." },
    value: {
      control: false,
      description: "Current value when managed by the parent.",
    },
    onChange: { description: "Native input change event." },
    disabled: { description: "Prevents focus and editing." },
    readOnly: { description: "Allows selection without editing." },
  },
  decorators: [
    (Story) => (
      <Stack>
        <Story />
      </Stack>
    ),
  ],
} satisfies Meta<typeof Input>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Uncontrolled: Story = {
  render: (args) => (
    <FormField id="input-name" label="نام">
      <Input {...args} />
    </FormField>
  ),
};
export const Controlled: Story = {
  render: function ControlledInput(args) {
    const [value, setValue] = useState("نگار");
    return (
      <FormField
        id="input-controlled"
        label="نام نمایشی"
        hint={`${value.length} نویسه`}
      >
        <Input
          {...args}
          value={value}
          onChange={(event) => setValue(event.currentTarget.value)}
        />
      </FormField>
    );
  },
};
export const Disabled: Story = {
  args: { disabled: true, defaultValue: "سارا" },
  render: (args) => (
    <FormField id="input-disabled" label="نام">
      <Input {...args} />
    </FormField>
  ),
};
export const ReadOnly: Story = {
  args: { readOnly: true, defaultValue: "نگار (ID-2048)" },
  render: (args) => (
    <FormField id="input-readonly" label="شناسه">
      <Input {...args} />
    </FormField>
  ),
};
export const Error: Story = {
  render: (args) => (
    <FormField id="input-error" label="نام" error="نام را وارد کنید.">
      <Input {...args} />
    </FormField>
  ),
};
