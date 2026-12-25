import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";
import { Checkbox, FormField, Label } from "../index";
import { Row, Stack } from "./Examples";

const meta = {
  title: "Forms/Checkbox",
  component: Checkbox,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Label each choice and press Space to toggle it. A mixed state indicates partial selection in a group, not a third stored boolean value.",
      },
    },
  },
  argTypes: {
    checked: {
      control: false,
      description: "Selection managed by the parent with onChange.",
    },
    defaultChecked: {
      description: "Initial selection for an uncontrolled checkbox.",
    },
    indeterminate: { description: "Displays a partially selected group." },
    disabled: { description: "Prevents selection changes and focus." },
    onChange: {
      description: "Read the new state from event.currentTarget.checked.",
    },
  },
  render: (args) => (
    <Row>
      <Label>
        <Checkbox {...args} /> نمایش جزئیات
      </Label>
    </Row>
  ),
} satisfies Meta<typeof Checkbox>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Uncontrolled: Story = {};
export const Checked: Story = { args: { defaultChecked: true } };
export const Indeterminate: Story = {
  args: { indeterminate: true },
  render: (args) => (
    <Row>
      <Label>
        <Checkbox {...args} /> انتخاب همه
      </Label>
    </Row>
  ),
};
export const Disabled: Story = { args: { disabled: true } };
export const DisabledChecked: Story = {
  args: { disabled: true, defaultChecked: true },
};
export const Error: Story = {
  render: (args) => (
    <Stack>
      <FormField
        id="checkbox-terms"
        label="شرایط را می‌پذیرم"
        error="برای ادامه، شرایط را تأیید کنید."
      >
        <Checkbox {...args} required />
      </FormField>
    </Stack>
  ),
};
export const Controlled: Story = {
  render: function ControlledCheckbox(args) {
    const [checked, setChecked] = useState(false);
    return (
      <Row>
        <Label>
          <Checkbox
            {...args}
            checked={checked}
            onChange={(event) => setChecked(event.currentTarget.checked)}
          />{" "}
          نمایش جزئیات
        </Label>
        <span>{checked ? "انتخاب شد" : "انتخاب نشد"}</span>
      </Row>
    );
  },
  play: async ({ canvasElement }) => {
    const checkbox = within(canvasElement).getByRole("checkbox");
    checkbox.focus();
    await userEvent.keyboard(" ");
    await expect(checkbox).toHaveProperty("checked", true);
  },
};
