import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "storybook/test";
import {
  JalaliDatePicker,
  type JalaliDatePickerProps,
} from "../components/calendar";
import { Stack } from "./Examples";

function ControlledPicker(args: JalaliDatePickerProps) {
  const [value, setValue] = useState(args.value);
  return (
    <Stack>
      <JalaliDatePicker
        {...args}
        value={value}
        onChange={(iso) => {
          setValue(iso);
          args.onChange(iso);
        }}
      />
      <p>
        تاریخ انتخاب‌شده به قالب میلادی برای ثبت در سیستم (ISO):{" "}
        <bdi>{value || "—"}</bdi>
      </p>
    </Stack>
  );
}

const meta = {
  title: "Forms/JalaliDatePicker",
  component: JalaliDatePicker,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Saturday-first RTL calendar. Tab reaches one day; Left moves forward and Right backward. Home/End reach week edges. Page Up/Down change month, Shift changes year. Enter or Space selects.",
      },
    },
  },
  args: { value: "2024-03-20", onChange: fn() },
  argTypes: {
    value: {
      description:
        "Controlled Gregorian date (YYYY-MM-DD), or an empty string.",
    },
    onChange: {
      description:
        "Receives the ISO selection or an empty string when cleared.",
    },
    min: { description: "First selectable Gregorian date, inclusive." },
    max: { description: "Last selectable Gregorian date, inclusive." },
    required: { description: "Hides the clear action." },
    disabled: { description: "Disables date selection and navigation." },
  },
  render: (args) => <ControlledPicker key={args.value} {...args} />,
} satisfies Meta<typeof JalaliDatePicker>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Empty: Story = { args: { value: "" } };
export const Required: Story = { args: { required: true } };
export const Disabled: Story = { args: { disabled: true } };
export const Bounded: Story = {
  args: { min: "2024-03-19", max: "2024-03-28" },
};
export const Narrow: Story = {
  decorators: [
    (Story) => (
      <div className="w-64 max-w-full">
        <Story />
      </div>
    ),
  ],
};
export const Keyboard: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("gridcell", { selected: true }));
    await userEvent.keyboard("{ArrowLeft}{Enter}");
    await expect(args.onChange).toHaveBeenLastCalledWith("2024-03-21");
  },
};
