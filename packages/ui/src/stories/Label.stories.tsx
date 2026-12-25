import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";
import { Input, Label } from "../index";
import { Stack } from "./Examples";

const meta = {
  title: "Forms/Label",
  component: Label,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Connect the visible label to its control with a matching htmlFor and unique id. Clicking the label should focus the control.",
      },
    },
  },
  args: { htmlFor: "label-name", children: "نام کامل" },
  argTypes: {
    htmlFor: { description: "Unique id of the corresponding control." },
    children: { description: "Persistent, visible name of the field." },
  },
  render: (args) => (
    <Stack>
      <Label {...args} />
      <Input id={args.htmlFor} />
    </Stack>
  ),
} satisfies Meta<typeof Label>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Linked: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByText("نام کامل"));
    await expect(canvasElement.ownerDocument.activeElement).toBe(
      canvas.getByRole("textbox"),
    );
  },
};
export const LongLabel: Story = {
  args: {
    htmlFor: "label-address",
    children:
      "نشانی کامل محل سکونت را به همراه شماره واحد و کد پستی ده رقمی وارد کنید",
  },
};
