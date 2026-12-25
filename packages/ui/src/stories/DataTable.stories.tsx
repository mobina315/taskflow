import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "storybook/test";
import { DataTable, type DataColumn, type TableQuery } from "../index";
import { Stack } from "./Examples";

type Member = { id: string; name: string; group: string; email: string };

const members: readonly Member[] = [
  { id: "M-104", name: "سارا راد", group: "طراحی", email: "sara@example.org" },
  {
    id: "M-205",
    name: "نیما بهار",
    group: "پشتیبانی",
    email: "nima@example.org",
  },
  {
    id: "M-301",
    name: "مینا شایان",
    group: "طراحی",
    email: "mina@example.org",
  },
];
const nameColumn: DataColumn<Member> = {
  id: "name",
  header: "نام",
  value: (row) => row.name,
};
const columns: readonly DataColumn<Member>[] = [
  nameColumn,
  {
    id: "group",
    header: "گروه",
    value: (row) => row.group,
    filterOptions: ["طراحی", "پشتیبانی"].map((value) => ({
      label: value,
      value,
    })),
  },
  {
    id: "email",
    header: "رایانامه",
    value: (row) => row.email,
    sortable: false,
    render: (row) => <bdi dir="ltr">{row.email}</bdi>,
  },
];

const meta = {
  title: "Data/DataTable",
  component: DataTable<Member>,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Give the table a descriptive label and each row a persistent ID. Use plain values for sorting and search, and isolate LTR content in renderers. Tab to sort, select or edit; Enter saves an edit and Escape cancels it.",
      },
    },
  },
  args: {
    label: "فهرست اعضا",
    data: members,
    getRowId: (row) => row.id,
    columns,
    onSelectionChange: fn(),
    onRetry: fn(),
  },
  argTypes: {
    label: { description: "Accessible name of the table." },
    data: {
      description: "All client rows, or only the current page in server mode.",
    },
    columns: {
      control: false,
      description:
        "Typed values, custom cells, sort flags, filter options and optional edit handlers.",
    },
    getRowId: {
      control: false,
      description: "Stable identity independent of row order and page.",
    },
    searchable: { description: "Show the search field (off by default)." },
    normalize: {
      control: false,
      description: "Adapt text for matching without changing displayed values.",
    },
    selectable: { description: "Enable row and current-page checkboxes." },
    onSelectionChange: { description: "Reports selected row IDs." },
    paginate: {
      description: "Page client data by default; disable to show all matches.",
    },
    pageSize: {
      control: { type: "number", min: 1, step: 1 },
      description: "Client rows per page (default 10).",
    },
    server: {
      control: false,
      description:
        "Parent owns the one-based query, total count and page data.",
    },
    loading: { description: "Show a pending request." },
    error: { description: "Explain why the data could not be loaded." },
    onRetry: { description: "Request the data again after a failure." },
  },
} satisfies Meta<typeof DataTable<Member>>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Loading: Story = { args: { loading: true, data: [] } };
export const Empty: Story = { args: { data: [] } };
export const Error: Story = {
  args: { error: "دریافت فهرست اعضا انجام نشد.", data: [] },
  play: async ({ canvasElement, args }) => {
    await userEvent.click(
      within(canvasElement).getByRole("button", { name: "تلاش دوباره" }),
    );
    await expect(args.onRetry).toHaveBeenCalled();
  },
};
export const SearchFilterAndSelect: Story = {
  args: { searchable: true, selectable: true, pageSize: 2 },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await userEvent.selectOptions(canvas.getByLabelText("فیلتر گروه"), "طراحی");
    await userEvent.type(canvas.getByLabelText("جست‌وجو"), "mina");
    await expect(await canvas.findByText("مینا شایان")).toBeVisible();
    await userEvent.click(canvas.getByLabelText("انتخاب M-301"));
    await expect(args.onSelectionChange).toHaveBeenLastCalledWith(["M-301"]);
  },
};
export const ResponsiveMixedContent: Story = {
  decorators: [
    (Story) => (
      <Stack>
        <Story />
      </Stack>
    ),
  ],
  args: {
    paginate: false,
    data: [
      ...members,
      {
        id: "M-402",
        name: "آوا نور",
        group: "پژوهش و بررسی تجربهٔ کاربران فارسی‌زبان در نمایشگرهای کوچک",
        email: "ava.research+mobile@example.org",
      },
    ],
  },
};
export const InlineEditing: Story = {
  render: function EditableMembers(args) {
    const [data, setData] = useState(args.data);
    const editable: DataColumn<Member> = {
      ...nameColumn,
      edit: {
        validate: (text) => (text.trim() ? undefined : "نام را وارد کنید."),
        save: (text, row) => {
          setData((rows) =>
            rows.map((member) =>
              member.id === row.id ? { ...member, name: text.trim() } : member,
            ),
          );
        },
      },
    };
    return (
      <DataTable
        {...args}
        data={data}
        columns={[editable, ...columns.slice(1)]}
      />
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(
      canvas.getByRole("button", { name: "ویرایش نام M-104" }),
    );
    const editor = canvas.getByLabelText("مقدار نام");
    await userEvent.clear(editor);
    await userEvent.keyboard("{Enter}");
    await expect(await canvas.findByText("نام را وارد کنید.")).toBeVisible();
    await userEvent.type(editor, "سارا نوری{Enter}");
    await expect(await canvas.findByText("سارا نوری")).toBeVisible();
  },
};
export const ControlledServerPaging: Story = {
  args: { columns: [{ ...nameColumn, sortable: false }] },
  render: function ServerPage(args) {
    const [query, setQuery] = useState<TableQuery>({
      page: 1,
      pageSize: 2,
      search: "",
      filters: {},
      sorting: [],
    });
    const start = (query.page - 1) * query.pageSize;
    return (
      <DataTable
        {...args}
        data={args.data.slice(start, start + query.pageSize)}
        server={{ query, total: args.data.length, onChange: setQuery }}
      />
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "صفحه بعد" }));
    await expect(await canvas.findByText("مینا شایان")).toBeVisible();
  },
};
