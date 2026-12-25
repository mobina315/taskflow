import type { Meta, StoryObj } from "@storybook/react-vite";
import { Text } from "../index";
import { Stack } from "./Examples";

const sizes = ["xs", "sm", "md", "lg", "xl", "2xl", "3xl"] as const;
const tones = ["default", "muted", "success", "danger"] as const;
const elements = ["p", "span", "small"] as const;
const meta = {
  title: "Typography/Text",
  component: Text,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Use paragraphs for blocks, spans for inline text, and small for side notes. Describe success and failure in words, not just color.",
      },
    },
  },
  args: {
    as: "p",
    children: "این یک متن نمونه است.",
    size: "md",
    tone: "default",
  },
  argTypes: {
    as: {
      options: elements,
      control: "select",
      description: "Underlying text element.",
    },
    size: {
      options: sizes,
      control: "select",
      description: "Type scale for the selected element.",
    },
    tone: {
      options: tones,
      control: "select",
      description: "Emphasis or feedback color.",
    },
    children: { description: "Text and inline content." },
  },
} satisfies Meta<typeof Text>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Elements: Story = {
  render: (args) => (
    <Stack>
      {elements.map((as) => (
        <Text {...args} as={as} key={as}>
          نمونه عنصر {as}
        </Text>
      ))}
    </Stack>
  ),
};
export const Sizes: Story = {
  render: (args) => (
    <Stack>
      {sizes.map((size) => (
        <Text {...args} size={size} key={size}>
          متن نمونه — {size}
        </Text>
      ))}
    </Stack>
  ),
};
export const Tones: Story = {
  render: (args) => (
    <Stack>
      <Text {...args} tone="default">
        اطلاعات وارد شده
      </Text>
      <Text {...args} tone="muted">
        آخرین تغییر: سه دقیقه پیش
      </Text>
      <Text {...args} tone="success">
        ذخیره شد.
      </Text>
      <Text {...args} tone="danger">
        ذخیره نشد. دوباره تلاش کنید.
      </Text>
    </Stack>
  ),
};
export const MixedDirection: Story = {
  render: (args) => (
    <Stack>
      <Text {...args}>
        برای پیگیری درخواست شماره <bdi>REF-2026/012</bdi> لطفاً تا ساعت ۱۶:۳۰
        پاسخ خود را به نشانی <bdi>persian-and-english-support@example.com</bdi>{" "}
        بفرستید.
      </Text>
    </Stack>
  ),
};
