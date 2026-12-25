import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";
import { FormField, Select } from "../index";
import { Stack } from "./Examples";

const meta = {
  title: "Forms/Select",
  component: Select,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A labelled native select keeps platform keyboard and mobile picker behavior. Provide meaningful option text and a visible label even when a prompt option is present.",
      },
    },
  },
  args: {
    children: [
      <option key="empty" value="" disabled>
        انتخاب کنید
      </option>,
      <option key="fa" value="fa">
        فارسی (FA)
      </option>,
      <option key="en" value="en">
        انگلیسی (EN)
      </option>,
      <option key="ar" value="ar" disabled>
        عربی (AR)
      </option>,
    ],
  },
  argTypes: {
    children: {
      control: false,
      description: "Native option elements and their submitted values.",
    },
    defaultValue: {
      description: "Initially selected value for uncontrolled usage.",
    },
    value: {
      control: false,
      description: "Option value managed by the parent.",
    },
    onChange: { description: "Native selection event with the new value." },
    disabled: { description: "Makes the entire selector unavailable." },
  },
  decorators: [
    (Story) => (
      <Stack>
        <Story />
      </Stack>
    ),
  ],
} satisfies Meta<typeof Select>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Uncontrolled: Story = {
  args: { defaultValue: "" },
  render: (args) => (
    <FormField id="select-language" label="زبان">
      <Select {...args} />
    </FormField>
  ),
};
export const Controlled: Story = {
  render: function ControlledSelect(args) {
    const [value, setValue] = useState("fa");
    return (
      <FormField id="select-controlled" label="زبان" hint={`کد زبان: ${value}`}>
        <Select
          {...args}
          value={value}
          onChange={(event) => setValue(event.currentTarget.value)}
        />
      </FormField>
    );
  },
  play: async ({ canvasElement }) => {
    const select = within(canvasElement).getByRole("combobox");
    await userEvent.selectOptions(select, "en");
    await expect(select).toHaveProperty("value", "en");
  },
};
export const Disabled: Story = {
  args: { disabled: true, defaultValue: "fa" },
  render: (args) => (
    <FormField id="select-disabled" label="زبان">
      <Select {...args} />
    </FormField>
  ),
};
export const Error: Story = {
  args: { defaultValue: "", required: true },
  render: (args) => (
    <FormField id="select-error" label="زبان" error="یک زبان انتخاب کنید.">
      <Select {...args} />
    </FormField>
  ),
};
