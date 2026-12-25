import type { Meta, StoryObj } from "@storybook/react-vite";
import { Skeleton } from "../index";
import { Stack } from "./Examples";

const meta = {
  title: "Feedback/Skeleton",
  component: Skeleton,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A visual placeholder, not a progress meter. Mark the containing region busy and announce loading once for the group, rather than for every placeholder.",
      },
    },
  },
  args: { style: { height: "1rem", width: "75%" } },
  argTypes: {
    style: { description: "Match the dimensions of the content being loaded." },
    className: { description: "Additional classes for the placeholder div." },
  },
} satisfies Meta<typeof Skeleton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Line: Story = {};
export const LoadingContent: Story = {
  render: (args) => (
    <Stack>
      <span role="status">در حال بارگذاری…</span>
      <section aria-busy="true" aria-label="پیش‌نمایش">
        <Stack>
          <Skeleton style={{ width: "45%", height: "2rem" }} />
          <Skeleton style={{ width: "100%", height: "1rem" }} />
          <Skeleton {...args} />
        </Stack>
      </section>
    </Stack>
  ),
};
