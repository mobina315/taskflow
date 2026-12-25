import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, waitFor, within } from "storybook/test";
import { Button, Dialog, FormField, Input, Text } from "../index";

const meta = {
  title: "Overlays/Dialog",
  component: Dialog,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A controlled modal named by its visible heading. Tab and Shift+Tab stay inside. Escape or the labelled close button dismisses it and returns focus to the trigger or previously focused control. Keep the opener mounted.",
      },
    },
  },
  args: {
    open: false,
    onOpenChange: fn(),
    title: "ویرایش نام نمایشی",
    description: "این نام برای سایر اعضا نمایش داده می‌شود.",
    trigger: <Button>ویرایش نام</Button>,
    children: (
      <FormField label="نام نمایشی">
        <Input defaultValue="سارا راد" />
      </FormField>
    ),
  },
  argTypes: {
    open: {
      control: false,
      description: "Visibility controlled by the parent.",
    },
    onOpenChange: {
      control: false,
      description: "Receives open and dismiss requests.",
    },
    title: { description: "Visible heading and accessible name." },
    description: {
      description: "Optional short explanation announced with the title.",
    },
    trigger: {
      control: false,
      description: "Optional focusable opener that forwards props and its ref.",
    },
    children: {
      control: false,
      description: "Main content, including labelled fields.",
    },
    footer: {
      control: false,
      description: "Optional actions stacked on mobile.",
    },
  },
  render: function ControlledDialog(args) {
    const [open, setOpen] = useState(args.open);
    function change(next: boolean) {
      setOpen(next);
      args.onOpenChange(next);
    }
    return (
      <Dialog
        {...args}
        open={open}
        onOpenChange={change}
        footer={<Button onClick={() => change(false)}>تأیید</Button>}
      />
    );
  },
} satisfies Meta<typeof Dialog>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const ResponsiveMixedContent: Story = {
  args: {
    title: "بررسی اطلاعات تماس پیش از ارسال دعوت‌نامه برای اعضای جدید",
    children: (
      <Text as="p">
        نشانی گیرنده: <bdi>design.research+mobile@example.org</bdi>
      </Text>
    ),
  },
};
export const Keyboard: Story = {
  play: async ({ canvasElement, args }) => {
    const trigger = within(canvasElement).getByRole("button", {
      name: "ویرایش نام",
    });
    const page = within(canvasElement.ownerDocument.body);
    trigger.focus();
    await userEvent.keyboard("{Enter}");
    const dialog = await page.findByRole("dialog", { name: args.title });
    await expect(dialog).toHaveAccessibleDescription(args.description);
    await userEvent.tab();
    await expect(within(dialog).getByRole("textbox")).toHaveFocus();
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(trigger).toHaveFocus());
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(false);
  },
};
