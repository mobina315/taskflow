import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "storybook/test";
import { SearchInput, Text } from "../index";
import { Stack } from "./Examples";

const meta = {
  title: "Forms/SearchInput",
  component: SearchInput,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Give search a persistent accessible name distinct from the placeholder. Escape clears the query. Update controlled text immediately; use the debounced callback for the search itself.",
      },
    },
  },
  args: {
    "aria-label": "جستجوی متن",
    placeholder: "جستجو…",
    onValueChange: fn(),
    onSearch: fn(),
    delay: 300,
  },
  argTypes: {
    "aria-label": {
      description: "Accessible name identifying the search scope.",
    },
    placeholder: { description: "Prompt shown when the query is empty." },
    defaultValue: { description: "Initial query for uncontrolled usage." },
    value: {
      control: false,
      description: "Current query when managed by the parent.",
    },
    onValueChange: {
      description: "Immediate query update on each edit or clear.",
    },
    onSearch: { description: "Receives the latest query after typing pauses." },
    disabled: { description: "Disables editing and clearing the query." },
    readOnly: { description: "Allows reading the query without altering it." },
    delay: {
      control: { type: "number", min: 0, step: 50 },
      description: "Debounce interval in milliseconds (default 300).",
    },
  },
  decorators: [
    (Story) => (
      <Stack>
        <Story />
      </Stack>
    ),
  ],
} satisfies Meta<typeof SearchInput>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Uncontrolled: Story = {};
export const LongQuery: Story = {
  args: {
    defaultValue:
      "بررسی نتایج جستجوی ترکیبی با عبارت انگلیسی Release Notes v2.1 و شماره ۱۴۰۵",
  },
};
export const Disabled: Story = {
  args: { disabled: true, defaultValue: "نسخه v2" },
};
export const ReadOnly: Story = {
  args: { readOnly: true, defaultValue: "نسخه v2" },
};
export const Error: Story = {
  args: {
    defaultValue: "آ",
    "aria-invalid": true,
    "aria-describedby": "search-error",
  },
  render: (args) => (
    <>
      <SearchInput {...args} />
      <Text id="search-error" role="alert" tone="danger">
        حداقل دو نویسه وارد کنید.
      </Text>
    </>
  ),
};
export const Controlled: Story = {
  render: function ControlledSearch(args) {
    const [value, setValue] = useState("");
    const [query, setQuery] = useState("");
    return (
      <>
        <SearchInput
          {...args}
          value={value}
          onValueChange={(next) => {
            setValue(next);
            args.onValueChange?.(next);
          }}
          onSearch={(next) => {
            setQuery(next);
            args.onSearch?.(next);
          }}
        />
        <Text>
          متن ورودی: <bdi>{value}</bdi>
        </Text>
        <Text tone="muted">
          آخرین جستجو: <bdi>{query}</bdi>
        </Text>
      </>
    );
  },
};
export const EscapeToClear: Story = {
  play: async ({ canvasElement, args }) => {
    const input = within(canvasElement).getByLabelText("جستجوی متن");
    await userEvent.type(input, "نسخه v2");
    await userEvent.keyboard("{Escape}");
    await expect(input).toHaveProperty("value", "");
    await expect(args.onValueChange).toHaveBeenLastCalledWith("");
  },
};
