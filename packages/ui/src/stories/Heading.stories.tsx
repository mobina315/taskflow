import type { Meta, StoryObj } from "@storybook/react-vite";
import { Heading } from "../index";
import { Stack } from "./Examples";

const levels = [1, 2, 3, 4, 5, 6] as const;
const sizes = ["xs", "sm", "md", "lg", "xl", "2xl", "3xl"] as const;
const meta = {
  title: "Typography/Heading",
  component: Heading,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Choose the level for the document outline, without skipping levels. Change size independently for visual emphasis.",
      },
    },
  },
  args: { level: 2, size: "xl", children: "معرفی امکانات جدید" },
  argTypes: {
    level: {
      options: levels,
      control: "select",
      description: "Semantic HTML heading rank (h1–h6).",
    },
    size: {
      options: sizes,
      control: "select",
      description: "Font size, independent of heading rank.",
    },
    children: {
      description: "Descriptive title for the section that follows.",
    },
  },
} satisfies Meta<typeof Heading>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Levels: Story = {
  render: (args) => (
    <Stack>
      {levels.map((level) => (
        <Heading {...args} key={level} level={level}>
          عنوان سطح {level}
        </Heading>
      ))}
    </Stack>
  ),
};
export const Sizes: Story = {
  render: (args) => (
    <Stack>
      {sizes.map((size) => (
        <Heading {...args} key={size} size={size}>
          عنوان نمونه — {size}
        </Heading>
      ))}
    </Stack>
  ),
};
export const LongTitle: Story = {
  args: {
    size: "3xl",
    children: "راهنمای کامل استفاده از نسخه Web 2.0 در نمایشگرهای کوچک و بزرگ",
  },
  render: (args) => (
    <Stack>
      <Heading {...args} />
    </Stack>
  ),
};
