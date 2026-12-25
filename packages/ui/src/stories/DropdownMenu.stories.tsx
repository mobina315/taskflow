import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, waitFor, within } from "storybook/test";
import { Button, DropdownMenu } from "../index";

const meta = {
  title: "Overlays/DropdownMenu",
  component: DropdownMenu,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Use a labelled button for the menu. Enter or ArrowDown opens it, arrow keys skip disabled actions, Enter selects and Escape cancels. State destructive intent in the action text instead of relying on color.",
      },
    },
  },
  args: {
    trigger: <Button variant="outline">عملیات</Button>,
    items: [
      { label: "ویرایش", onSelect: fn() },
      { label: "تکثیر", disabled: true, onSelect: fn() },
      { label: "حذف", danger: true, onSelect: fn() },
    ],
  },
  argTypes: {
    trigger: {
      control: false,
      description: "A named, focusable element forwarding its props and ref.",
    },
    items: {
      control: false,
      description:
        "Ordered actions with a label and onSelect callback. Set disabled to prevent selection or danger to emphasize a destructive action.",
    },
  },
} satisfies Meta<typeof DropdownMenu>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Empty: Story = { args: { items: [] } };
export const Disabled: Story = {
  args: { trigger: <Button disabled>عملیات</Button> },
};
export const ResponsiveMixedContent: Story = {
  args: {
    items: [
      { label: "دریافت نسخهٔ کامل گزارش ماهانه با قالب PDF", onSelect: fn() },
      { label: "ارسال به reports+monthly@example.org", onSelect: fn() },
    ],
  },
};
export const Keyboard: Story = {
  play: async ({ canvasElement, args }) => {
    const trigger = within(canvasElement).getByRole("button");
    const page = within(canvasElement.ownerDocument.body);
    trigger.focus();
    await userEvent.keyboard("{ArrowDown}");
    const first = await page.findByRole("menuitem", { name: "ویرایش" });
    await waitFor(() => expect(first).toHaveFocus());
    await userEvent.keyboard("{ArrowDown}");
    await waitFor(() =>
      expect(page.getByRole("menuitem", { name: "حذف" })).toHaveFocus(),
    );
    await userEvent.keyboard("{Enter}");
    await expect(args.items[2].onSelect).toHaveBeenCalledTimes(1);
    await expect(args.items[1].onSelect).not.toHaveBeenCalled();
    await waitFor(() => expect(trigger).toHaveFocus());
  },
};
