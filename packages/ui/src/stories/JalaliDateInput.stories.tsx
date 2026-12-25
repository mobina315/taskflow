import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "storybook/test";
import {
  JalaliDateInput,
  type JalaliDateInputProps,
} from "../components/calendar";
import { FormField } from "../components/forms";
import { Stack } from "./Examples";

function ControlledInput(args: JalaliDateInputProps) {
  const [value, setValue] = useState(args.value);
  return (
    <Stack>
      <FormField
        label="تاریخ تحویل"
        hint="تاریخ شمسی را با ارقام فارسی یا انگلیسی وارد کنید، یا با کلیدهای Alt + ↓ تقویم را باز کنید."
        error={
          args["aria-invalid"]
            ? "تاریخ تحویل باید بعد از تاریخ شروع باشد."
            : undefined
        }
      >
        <JalaliDateInput
          {...args}
          value={value}
          onChange={(iso) => {
            setValue(iso);
            args.onChange(iso);
          }}
        />
      </FormField>
      <p>
        تاریخ میلادی (ISO): <bdi>{value || "—"}</bdi>
      </p>
    </Stack>
  );
}

const meta = {
  title: "Forms/JalaliDateInput",
  component: JalaliDateInput,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Use FormField for a persistent label and validation messages. Type eight digits or YYYY/MM/DD. Alt + Down opens the calendar; arrows move, Enter selects, Escape dismisses. Incomplete edits clear the stored date and block native submission.",
      },
    },
  },
  args: { value: "2024-03-20", onChange: fn() },
  argTypes: {
    value: {
      description:
        "Controlled Gregorian YYYY-MM-DD; use an empty string for no date.",
    },
    onChange: {
      description: "Store the ISO date or empty string immediately on change.",
    },
    min: { description: "Inclusive lower bound in Gregorian ISO format." },
    max: { description: "Inclusive upper bound in Gregorian ISO format." },
    disabled: { description: "Disables typing and opening the calendar." },
    required: {
      description: "Requires a valid date for native form submission.",
    },
    "aria-invalid": {
      description: "Signals a validation error supplied by the parent form.",
    },
  },
  render: (args) => <ControlledInput key={args.value} {...args} />,
} satisfies Meta<typeof JalaliDateInput>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Empty: Story = { args: { value: "" } };
export const Required: Story = { args: { required: true, value: "" } };
export const Disabled: Story = { args: { disabled: true } };
export const Error: Story = { args: { "aria-invalid": true } };
export const Bounded: Story = {
  args: { min: "2024-03-20", max: "2024-03-30" },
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
  args: { value: "" },
  play: async ({ canvasElement, args }) => {
    const input = within(canvasElement).getByRole("textbox", {
      name: "تاریخ تحویل",
    });
    await userEvent.type(input, "۱۴۰۳0101");
    await expect(input).toHaveProperty("value", "۱۴۰۳/۰۱/۰۱");
    await expect(args.onChange).toHaveBeenLastCalledWith("2024-03-20");
  },
};
