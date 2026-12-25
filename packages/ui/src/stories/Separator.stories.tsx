import type { Meta, StoryObj } from "@storybook/react-vite";
import { Separator } from "../index";
import { Row, Stack } from "./Examples";

const meta = {
  title: "Layout/Separator",
  component: Separator,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Use a semantic separator for a meaningful boundary between groups. Decorative lines should not be announced by assistive technology.",
      },
    },
  },
  args: { orientation: "horizontal", decorative: false },
  argTypes: {
    orientation: {
      control: "radio",
      options: ["horizontal", "vertical"],
      description: "Direction of the dividing line.",
    },
    decorative: {
      description:
        "Removes the semantic separator from the accessibility tree.",
    },
  },
} satisfies Meta<typeof Separator>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Horizontal: Story = {
  render: (args) => (
    <Stack>
      اطلاعات اصلی
      <Separator {...args} />
      توضیحات تکمیلی
    </Stack>
  ),
};
export const Vertical: Story = {
  args: { orientation: "vertical" },
  render: (args) => (
    <Row>
      امروز
      <div style={{ display: "flex", height: "1.5rem" }}>
        <Separator {...args} />
      </div>
      دیروز
    </Row>
  ),
};
export const Decorative: Story = { ...Horizontal, args: { decorative: true } };
