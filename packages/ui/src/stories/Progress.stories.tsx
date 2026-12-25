import type { Meta, StoryObj } from "@storybook/react-vite";
import { Progress } from "../index";
import { Stack } from "./Examples";

const meta = {
  title: "Feedback/Progress",
  component: Progress,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Use for measurable progress. Label the task rather than repeating the percentage; assistive technology can derive progress from the current and maximum values.",
      },
    },
  },
  args: { value: 45, max: 100, "aria-label": "بارگذاری فایل" },
  argTypes: {
    value: {
      control: { type: "range", min: 0, max: 100 },
      description: "Completed amount, from zero to the maximum.",
    },
    max: {
      control: { type: "number", min: 1 },
      description: "Amount representing completion.",
    },
    "aria-label": {
      description: "Accessible name for the task being measured.",
    },
  },
  render: (args) => (
    <Stack>
      <Progress {...args} />
    </Stack>
  ),
} satisfies Meta<typeof Progress>;
export default meta;
type Story = StoryObj<typeof meta>;

export const InProgress: Story = {};
export const Empty: Story = { args: { value: 0 } };
export const Complete: Story = { args: { value: 100 } };
export const CustomMaximum: Story = {
  args: { value: 3, max: 5, "aria-label": "مراحل تکمیل شده" },
};
