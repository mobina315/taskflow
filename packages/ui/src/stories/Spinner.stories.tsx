import type { Meta, StoryObj } from "@storybook/react-vite";
import { Spinner } from "../index";
import { Row } from "./Examples";

const sizes = ["sm", "md", "lg"] as const;
const meta = {
  title: "Feedback/Spinner",
  component: Spinner,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Use for indeterminate loading. Give the status a localized label describing what is pending. Avoid multiple announcements for one action.",
      },
    },
  },
  args: { size: "md", label: "در حال بارگذاری" },
  argTypes: {
    size: {
      control: "radio",
      options: sizes,
      description: "Visual diameter of the indicator.",
    },
    label: { description: "Accessible text describing the pending action." },
  },
} satisfies Meta<typeof Spinner>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Loading: Story = {};
export const Decorative: Story = {
  args: { label: undefined },
  render: (args) => (
    <Row>
      <Spinner {...args} />
      در حال بارگذاری…
    </Row>
  ),
};
export const Sizes: Story = {
  render: (args) => (
    <Row>
      {sizes.map((size) => (
        <Spinner {...args} size={size} key={size} />
      ))}
    </Row>
  ),
};
