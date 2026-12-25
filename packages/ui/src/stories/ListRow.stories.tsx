import type { Meta, StoryObj } from "@storybook/react-vite";
import { ListRow } from "../index";

const meta = {
  title: "Actions/ListRow",
  component: ListRow,
  tags: ["autodocs"],
  args: {
    children: (
      <>
        <span>گزارش هفتگی</span>
        <time dateTime="2026-12-25">۲۵ دسامبر ۲۰۲۶</time>
      </>
    ),
  },
} satisfies Meta<typeof ListRow>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
