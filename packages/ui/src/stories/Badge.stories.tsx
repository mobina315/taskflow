import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "../index";
import { Row } from "./Examples";

const labels = {
  neutral: "عادی",
  info: "اطلاع",
  warning: "هشدار",
  success: "تأیید شد",
  danger: "خطا",
};
const tones = Object.keys(labels) as Array<keyof typeof labels>;
const meta = {
  title: "Display/Badge",
  component: Badge,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Provide status text in addition to color or a dot. Use a semantic child if the badge is also a link.",
      },
    },
  },
  args: { children: "تأیید شد", tone: "success", dot: false },
  argTypes: {
    children: { description: "Short, human-readable status." },
    tone: {
      options: tones,
      control: "select",
      description: "Status color associated with the text.",
    },
    dot: { description: "Shows a supplementary status marker." },
    asChild: {
      control: false,
      description: "Styles a single child element without an extra wrapper.",
    },
  },
} satisfies Meta<typeof Badge>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Tones: Story = {
  render: (args) => (
    <Row>
      {tones.map((tone) => (
        <Badge {...args} key={tone} tone={tone}>
          {labels[tone]}
        </Badge>
      ))}
    </Row>
  ),
};
export const WithDots: Story = { ...Tones, args: { dot: true } };
export const AsLink: Story = {
  args: {
    asChild: true,
    tone: "info",
    children: <a href="#updates">نسخه v2.1</a>,
  },
};
