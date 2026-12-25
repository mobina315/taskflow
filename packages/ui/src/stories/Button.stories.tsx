import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "storybook/test";
import { Button } from "../index";
import { Row } from "./Examples";

const variants = [
  "primary",
  "secondary",
  "outline",
  "ghost",
  "danger",
  "link",
] as const;
const sizes = ["sm", "md", "lg", "icon-sm", "icon", "icon-lg"] as const;

const meta = {
  title: "Actions/Button",
  component: Button,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Use a button for actions and an anchor for navigation. Give icon-only actions an accessible name. Keep the busy action identifiable while loading.",
      },
    },
  },
  args: { children: "ذخیره", variant: "primary", size: "md", onClick: fn() },
  argTypes: {
    children: {
      description:
        "Visible action label or a single element when using asChild.",
    },
    variant: {
      control: "select",
      options: variants,
      description: "Visual emphasis and action intent.",
    },
    size: {
      control: "select",
      options: sizes,
      description: "Text button height or square icon button size.",
    },
    loading: {
      description: "Prevents duplicate actions while work is pending.",
    },
    loadingLabel: { description: "Action label during the busy state." },
    disabled: { description: "Disables native button interaction." },
    asChild: {
      control: false,
      description:
        "Applies button styling to the child instead of nesting interactive elements.",
    },
  },
} satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Variants: Story = {
  render: (args) => (
    <Row>
      {variants.map((variant) => (
        <Button {...args} key={variant} variant={variant}>
          {variant}
        </Button>
      ))}
    </Row>
  ),
};
export const Sizes: Story = {
  render: (args) => (
    <Row>
      {sizes.map((size) =>
        size.startsWith("icon") ? (
          <Button
            {...args}
            key={size}
            size={size}
            aria-label={`افزودن (${size})`}
          >
            <span aria-hidden="true">+</span>
          </Button>
        ) : (
          <Button {...args} key={size} size={size}>
            {size}
          </Button>
        ),
      )}
    </Row>
  ),
};
export const Disabled: Story = { args: { disabled: true } };
export const Loading: Story = {
  args: { loading: true, loadingLabel: "در حال ذخیره…" },
};
export const AsLink: Story = {
  args: {
    asChild: true,
    variant: "link",
    children: <a href="#details">مشاهده جزئیات</a>,
  },
};
export const DisabledLink: Story = {
  args: { ...AsLink.args, disabled: true },
};
export const LoadingLink: Story = {
  args: {
    ...AsLink.args,
    loading: true,
    children: <a href="#details">در حال بارگذاری…</a>,
  },
};
export const Keyboard: Story = {
  play: async ({ canvasElement, args }) => {
    const button = within(canvasElement).getByRole("button");
    button.focus();
    await userEvent.keyboard("{Enter} ");
    await expect(args.onClick).toHaveBeenCalledTimes(2);
  },
};
