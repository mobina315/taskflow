import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { Button, FormField, Input, Popover, Text } from "../index";

const meta = {
  title: "Overlays/Popover",
  component: Popover,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A non-modal dialog anchored to a button. Provide a short accessible label and name each interactive control. Enter opens it and moves focus inside; Escape dismisses it and restores trigger focus. Clicking outside also dismisses it.",
      },
    },
  },
  args: {
    label: "تنظیم نام",
    trigger: <Button variant="outline">تغییر نام</Button>,
    children: (
      <FormField label="نام">
        <Input defaultValue="سارا" />
      </FormField>
    ),
  },
  argTypes: {
    label: { description: "Accessible name of the non-modal dialog." },
    trigger: {
      control: false,
      description: "A labelled focusable control forwarding its props and ref.",
    },
    children: {
      control: false,
      description: "Content or controls placed beside the close button.",
    },
  },
} satisfies Meta<typeof Popover>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Disabled: Story = {
  args: { trigger: <Button disabled>تغییر نام</Button> },
};
export const ResponsiveMixedContent: Story = {
  args: {
    label: "روش تماس",
    trigger: <Button>راهنمای تماس</Button>,
    children: (
      <Text as="p">
        برای دریافت راهنمای تنظیمات و پیگیری درخواست‌های قبلی به نشانی{" "}
        <bdi>customer.support+requests@example.org</bdi> پیام بفرستید.
      </Text>
    ),
  },
};
export const Keyboard: Story = {
  play: async ({ canvasElement, args }) => {
    const trigger = within(canvasElement).getByRole("button");
    trigger.focus();
    await userEvent.keyboard("{Enter}");
    const popup = await within(canvasElement.ownerDocument.body).findByRole(
      "dialog",
      { name: args.label },
    );
    await expect(within(popup).getByRole("textbox")).toHaveFocus();
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(trigger).toHaveFocus());
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  },
};
