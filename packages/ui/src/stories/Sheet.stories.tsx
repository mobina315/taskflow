import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, waitFor, within } from "storybook/test";
import { Button, Label, Sheet, Switch, Text } from "../index";
import { Stack } from "./Examples";

const meta = {
  title: "Overlays/Sheet",
  component: Sheet,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A modal side panel with a visible title. In RTL, start is right and end is left. Tab cycles through the panel, Escape dismisses it and focus returns to the opener. Use a persistent external control when omitting the trigger.",
      },
    },
  },
  args: {
    open: false,
    onOpenChange: fn(),
    title: "تنظیمات اعلان‌ها",
    description: "روش دریافت پیام‌ها را انتخاب کنید.",
    trigger: <Button>تنظیمات</Button>,
    children: (
      <Label className="flex items-center gap-2">
        <Switch defaultChecked /> اعلان رایانامه
      </Label>
    ),
  },
  argTypes: {
    open: { control: false, description: "Visibility managed by the parent." },
    onOpenChange: {
      control: false,
      description: "Reports requests to open or close the panel.",
    },
    side: {
      options: ["start", "end"],
      control: "radio",
      description: "Logical viewport edge; defaults to end.",
    },
    title: { description: "Visible heading and accessible name." },
    description: { description: "Optional text describing the panel." },
    trigger: {
      control: false,
      description: "Optional focusable element forwarding its props and ref.",
    },
    children: {
      control: false,
      description: "Panel content, scrollable at small heights.",
    },
    footer: {
      control: false,
      description: "Optional actions or supporting information.",
    },
  },
  render: function ControlledSheet(args) {
    const [open, setOpen] = useState(args.open);
    function change(next: boolean) {
      setOpen(next);
      args.onOpenChange(next);
    }
    return (
      <>
        {!args.trigger && (
          <Button onClick={() => change(true)}>نمایش پنل</Button>
        )}
        <Sheet {...args} open={open} onOpenChange={change} />
      </>
    );
  },
} satisfies Meta<typeof Sheet>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Start: Story = { args: { side: "start" } };
export const ResponsiveMixedContent: Story = {
  args: {
    side: "end",
    children: (
      <Stack>
        <Text as="p">
          خلاصهٔ هفتگی تغییرات و یادآوری‌های مهم را به کدام نشانی‌ها بفرستیم؟
        </Text>
        {Array.from({ length: 24 }, (_, index) => (
          <Label className="flex items-center gap-2" key={index}>
            <Switch className="shrink-0" />
            <bdi>research+member-{index + 1}@example.org</bdi>
          </Label>
        ))}
      </Stack>
    ),
    footer: <Text tone="muted">تغییرات خودکار ذخیره می‌شوند.</Text>,
  },
};
export const ExternalOpener: Story = {
  args: { trigger: undefined },
  play: async ({ canvasElement, args }) => {
    const opener = within(canvasElement).getByRole("button", {
      name: "نمایش پنل",
    });
    await userEvent.click(opener);
    const panel = await within(canvasElement.ownerDocument.body).findByRole(
      "dialog",
      { name: args.title },
    );
    await expect(panel).toHaveAttribute("dir", "rtl");
    await userEvent.tab({ shift: true });
    await expect(within(panel).getByRole("switch")).toHaveFocus();
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(opener).toHaveFocus());
  },
};
