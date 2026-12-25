import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { Info } from "lucide-react";
import { Button, Tooltip } from "../index";

const meta = {
  title: "Overlays/Tooltip",
  component: Tooltip,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Supplementary text shown on hover or keyboard focus. The trigger needs its own accessible name; do not hide essential instructions or interactive controls in a tooltip. Escape dismisses the hint without moving focus.",
      },
    },
  },
  args: {
    label: "آخرین تغییرات به‌صورت خودکار ذخیره می‌شوند.",
    children: (
      <Button variant="ghost" size="icon" aria-label="راهنمای ذخیره">
        <Info aria-hidden size={16} />
      </Button>
    ),
  },
  argTypes: {
    label: { description: "Supplementary description, not the trigger name." },
    children: {
      control: false,
      description: "One focusable element forwarding its props and ref.",
    },
  },
} satisfies Meta<typeof Tooltip>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const ResponsiveMixedContent: Story = {
  args: {
    label:
      "برای باز کردن بخش جست‌وجو در همهٔ صفحه‌ها از میان‌بر Ctrl + K استفاده کنید.",
    children: <Button variant="outline">جست‌وجو</Button>,
  },
};
export const Keyboard: Story = {
  play: async ({ canvasElement, args }) => {
    const trigger = within(canvasElement).getByRole("button");
    const page = within(canvasElement.ownerDocument.body);
    trigger.focus();
    await expect(await page.findByRole("tooltip")).toHaveTextContent(
      args.label,
    );
    await expect(trigger).toHaveAccessibleDescription(args.label);
    await userEvent.keyboard("{Escape}");
    await waitFor(() =>
      expect(page.queryByRole("tooltip")).not.toBeInTheDocument(),
    );
    await expect(trigger).toHaveFocus();
  },
};
