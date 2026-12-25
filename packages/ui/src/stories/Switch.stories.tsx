import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";
import { Label, Switch } from "../index";
import { Row } from "./Examples";

const meta = {
  title: "Forms/Switch",
  component: Switch,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Use for an immediate on/off setting. Keep the label stable when the state changes. Keyboard users toggle the switch with Space.",
      },
    },
  },
  argTypes: {
    checked: {
      control: false,
      description: "On/off state managed by the parent.",
    },
    defaultChecked: {
      description: "Initial state for an uncontrolled switch.",
    },
    disabled: { description: "Makes the setting unavailable." },
    onChange: {
      description:
        "Read event.currentTarget.checked to update a controlled switch.",
    },
  },
  render: (args) => (
    <Row>
      <Label>
        <Switch {...args} /> اعلان‌ها
      </Label>
    </Row>
  ),
} satisfies Meta<typeof Switch>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Off: Story = {};
export const On: Story = { args: { defaultChecked: true } };
export const DisabledOff: Story = { args: { disabled: true } };
export const DisabledOn: Story = {
  args: { disabled: true, defaultChecked: true },
};
export const Controlled: Story = {
  render: function ControlledSwitch(args) {
    const [checked, setChecked] = useState(false);
    return (
      <Row>
        <Label>
          <Switch
            {...args}
            checked={checked}
            onChange={(event) => setChecked(event.currentTarget.checked)}
          />{" "}
          اعلان‌ها
        </Label>
        <span>{checked ? "روشن" : "خاموش"}</span>
      </Row>
    );
  },
  play: async ({ canvasElement }) => {
    const toggle = within(canvasElement).getByRole("switch");
    toggle.focus();
    await userEvent.keyboard(" ");
    await expect(toggle).toHaveProperty("checked", true);
  },
};
