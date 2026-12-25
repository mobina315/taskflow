import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";
import { Table } from "../index";
import { Stack } from "./Examples";

const meta = {
  title: "Data/Table",
  component: Table,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Native table with a horizontal scroll wrapper. Name it with a caption or aria-label, mark row and column headers with scope, and use native controls for keyboard actions inside cells.",
      },
    },
  },
  args: {
    "aria-label": "فهرست اعضا",
    children: (
      <>
        <thead>
          <tr>
            <th scope="col">نام</th>
            <th scope="col">گروه</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">سارا راد</th>
            <td>طراحی</td>
          </tr>
          <tr>
            <th scope="row">نیما بهار</th>
            <td>پشتیبانی</td>
          </tr>
        </tbody>
      </>
    ),
  },
  argTypes: {
    "aria-label": {
      description: "Accessible name when there is no visible caption.",
    },
    children: {
      control: false,
      description: "Native caption, table sections, rows and cells.",
    },
    dir: {
      description: "Reading direction; inherits RTL from the page by default.",
    },
  },
} satisfies Meta<typeof Table>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const ResponsiveMixedContent: Story = {
  decorators: [
    (Story) => (
      <Stack>
        <Story />
      </Stack>
    ),
  ],
  args: {
    dir: "rtl",
    style: { minWidth: "42rem" },
    children: (
      <>
        <thead>
          <tr>
            <th scope="col">شناسه</th>
            <th scope="col">گروه</th>
            <th scope="col">رایانامه</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">
              <bdi>M-104</bdi>
            </th>
            <td>پژوهش و بررسی تجربهٔ کاربران فارسی‌زبان در نمایشگرهای کوچک</td>
            <td>
              <a dir="ltr" href="mailto:sara@example.org">
                sara@example.org
              </a>
            </td>
          </tr>
          <tr>
            <th scope="row">
              <bdi>M-205</bdi>
            </th>
            <td>
              پشتیبانی <bdi>Release v2.1</bdi>
            </td>
            <td>
              <a dir="ltr" href="mailto:nima@example.org">
                nima@example.org
              </a>
            </td>
          </tr>
        </tbody>
      </>
    ),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    canvas.getByRole("link", { name: "sara@example.org" }).focus();
    await userEvent.tab();
    await expect(
      canvas.getByRole("link", { name: "nima@example.org" }),
    ).toHaveFocus();
  },
};
