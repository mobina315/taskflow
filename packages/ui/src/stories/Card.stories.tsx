import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge, Card, Heading, Text } from "../index";
import { Stack } from "./Examples";

const meta = {
  title: "Layout/Card",
  component: Card,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A non-interactive container. Use a real heading for the title and a link or button for interactive content. Only name a region when it is useful for navigation.",
      },
    },
  },
  args: { children: "محتوای کارت" },
  argTypes: {
    children: { description: "Content grouped together within the card." },
    className: { description: "Additional classes for the outer div." },
  },
} satisfies Meta<typeof Card>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const ResponsiveMixedContent: Story = {
  render: (args) => (
    <Stack>
      <Card {...args} style={{ padding: "1rem" }}>
        <Badge tone="info">نسخه جدید</Badge>
        <Heading level={2} size="lg">
          راهنمای نمایش متن‌های فارسی و انگلیسی در صفحه‌های کوچک
        </Heading>
        <Text>
          برای مشاهده توضیحات کامل در نسخه <bdi>v2.4.0</bdi>، پرونده زیر را باز
          کنید.
        </Text>
        <Text tone="muted">
          <bdi>ReleaseNotes-2026-12-22-Final-Revision-03.pdf</bdi>
        </Text>
      </Card>
    </Stack>
  ),
};
