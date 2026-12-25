import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { DataTable, type DataColumn, type TableQuery } from "../index";

afterEach(() => cleanup());

type Member = { id: string; name: string; group: string; count: number };
const data: readonly Member[] = [
  { id: "m-8", name: "سارا", group: "design", count: 10 },
  { id: "m-3", name: "نیما", group: "support", count: 20 },
  { id: "m-6", name: "نیکا", group: "design", count: 2 },
];
const nameColumn: DataColumn<Member> = {
  id: "name",
  header: "نام",
  value: (row) => row.name,
};
const columns: readonly DataColumn<Member>[] = [
  nameColumn,
  { id: "count", header: "تعداد", value: (row) => row.count },
  {
    id: "group",
    header: "گروه",
    value: (row) => row.group,
    sortable: false,
    filterOptions: [
      { label: "طراحی", value: "design" },
      { label: "پشتیبانی", value: "support" },
    ],
    render: (row) => <bdi>{row.group === "design" ? "طراحی" : "پشتیبانی"}</bdi>,
  },
];
const props = {
  label: "اعضا",
  data,
  columns,
  getRowId: (row: Member) => row.id,
};
const button = (name: string) => screen.getByRole("button", { name });
const rowNames = () =>
  screen
    .getAllByRole("cell", { name: /^(سارا|نیما|نیکا)$/ })
    .map((cell) => cell.textContent);

describe("DataTable client rows", () => {
  it("names the table, renders custom cells and keeps optional controls off by default", () => {
    render(<DataTable {...props} />);
    expect(screen.getByRole("table", { name: "اعضا" })).toBeTruthy();
    expect(screen.getAllByRole("cell", { name: "طراحی" })).toHaveLength(2);
    expect(screen.queryByLabelText("جست‌وجو")).toBeNull();
    expect(screen.queryByRole("checkbox")).toBeNull();
    expect(screen.queryByRole("button", { name: "گروه" })).toBeNull();
  });

  it("combines column values and normalized search, then announces no matches", async () => {
    const user = userEvent.setup();
    render(
      <DataTable
        {...props}
        searchable
        normalize={(value) => value.replace(/ي/g, "ی")}
      />,
    );
    await user.selectOptions(screen.getByLabelText("فیلتر گروه"), "design");
    expect(rowNames()).toEqual(["سارا", "نیکا"]);
    const search = screen.getByLabelText("جست‌وجو");
    await user.type(search, "ني");
    await waitFor(() => expect(rowNames()).toEqual(["نیکا"]));
    await user.type(search, "ما");
    await waitFor(() => expect(screen.queryByText("نیکا")).toBeNull());
    expect(screen.getByRole("status").textContent).toBeTruthy();
    await user.selectOptions(screen.getByLabelText("فیلتر گروه"), "support");
    expect(await screen.findByText("نیما")).toBeTruthy();
  });

  it("pages in both directions and can show all rows without pagination", async () => {
    const user = userEvent.setup();
    const { rerender } = render(<DataTable {...props} pageSize={2} />);
    expect(rowNames()).toEqual(["سارا", "نیما"]);
    await user.click(button("صفحه بعد"));
    expect(rowNames()).toEqual(["نیکا"]);
    await user.click(button("صفحه قبل"));
    expect(rowNames()).toEqual(["سارا", "نیما"]);
    rerender(<DataTable {...props} pageSize={2} paginate={false} />);
    expect(rowNames()).toEqual(["سارا", "نیما", "نیکا"]);
    expect(screen.queryByRole("button", { name: "صفحه بعد" })).toBeNull();
  });

  it("sorts numbers in both directions without moving selection to a different ID", async () => {
    const user = userEvent.setup();
    const onSelectionChange = vi.fn();
    render(
      <DataTable {...props} selectable onSelectionChange={onSelectionChange} />,
    );
    await user.click(screen.getByLabelText("انتخاب m-8"));
    expect(onSelectionChange).toHaveBeenLastCalledWith(["m-8"]);
    await user.click(button("تعداد"));
    const sorted = rowNames();
    expect(sorted[1]).toBe("سارا");
    expect(
      screen.getByRole("checkbox", { name: "انتخاب m-8", checked: true }),
    ).toBeTruthy();
    await user.click(button("تعداد"));
    expect(rowNames()).toEqual([...sorted].reverse());
    await user.click(screen.getByLabelText("انتخاب m-8"));
    expect(onSelectionChange).toHaveBeenLastCalledWith([]);
  });

  it("selects only the visible page", async () => {
    const user = userEvent.setup();
    const onSelectionChange = vi.fn();
    render(
      <DataTable
        {...props}
        selectable
        pageSize={2}
        onSelectionChange={onSelectionChange}
      />,
    );
    await user.click(screen.getByLabelText("انتخاب صفحه"));
    expect(onSelectionChange).toHaveBeenLastCalledWith(
      expect.arrayContaining(["m-8", "m-3"]),
    );
    expect(onSelectionChange).toHaveBeenLastCalledWith(
      expect.not.arrayContaining(["m-6"]),
    );
    await user.click(button("صفحه بعد"));
    expect(
      screen.getByRole("checkbox", { name: "انتخاب m-6", checked: false }),
    ).toBeTruthy();
  });

  it("offers a retry after a load error", async () => {
    const user = userEvent.setup();
    const onRetry = vi.fn();
    render(
      <DataTable
        {...props}
        data={[]}
        error="خطای دریافت اطلاعات"
        onRetry={onRetry}
      />,
    );
    expect(screen.getByText("خطای دریافت اطلاعات")).toBeTruthy();
    await user.click(button("تلاش دوباره"));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });
});

describe("DataTable controlled server query", () => {
  const query: TableQuery = {
    page: 1,
    pageSize: 2,
    search: "",
    filters: {},
    sorting: [],
  };

  it("requests the next page using total and never reprocesses the supplied server page", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const server = { query, total: 4, onChange };
    const { rerender } = render(
      <DataTable {...props} data={data.slice(0, 2)} server={server} />,
    );
    await user.click(button("صفحه بعد"));
    expect(onChange).toHaveBeenLastCalledWith({ ...query, page: 2 });
    expect(rowNames()).toEqual(["سارا", "نیما"]);
    const next = {
      ...query,
      page: 2,
      search: "remote",
      filters: { group: "support" },
      sorting: [{ id: "count", desc: false }],
    };
    rerender(
      <DataTable
        {...props}
        data={data.slice(1)}
        server={{ ...server, query: next }}
      />,
    );
    expect(rowNames()).toEqual(["نیما", "نیکا"]);
    await user.click(button("صفحه قبل"));
    expect(onChange).toHaveBeenLastCalledWith({ ...next, page: 1 });
  });

  it("reports search, filter and sorting changes against the parent query", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <DataTable
        {...props}
        searchable
        data={data.slice(0, 2)}
        server={{ query, total: 3, onChange }}
      />,
    );
    await user.selectOptions(screen.getByLabelText("فیلتر گروه"), "support");
    expect(onChange).toHaveBeenLastCalledWith({
      ...query,
      filters: { group: "support" },
    });
    await user.click(button("نام"));
    expect(onChange).toHaveBeenLastCalledWith({
      ...query,
      sorting: [{ id: "name", desc: expect.any(Boolean) }],
    });
    fireEvent.change(screen.getByLabelText("جست‌وجو"), {
      target: { value: "نیکا" },
    });
    await waitFor(() =>
      expect(onChange).toHaveBeenLastCalledWith({ ...query, search: "نیکا" }),
    );
    expect(rowNames()).toEqual(["سارا", "نیما"]);
  });
});

describe("DataTable inline editing", () => {
  const editor = () => screen.getByLabelText("مقدار نام");
  const edit = () => button("ویرایش نام m-8");

  it("validates before saving with Enter and passes the original row", async () => {
    const user = userEvent.setup();
    const save = vi.fn();
    const validate = vi.fn((text: string) =>
      text ? undefined : "نام لازم است.",
    );
    render(
      <DataTable
        {...props}
        columns={[{ ...nameColumn, edit: { validate, save } }]}
      />,
    );
    await user.click(edit());
    expect(editor()).toHaveProperty("value", "سارا");
    await user.clear(editor());
    await user.keyboard("{Enter}");
    expect(validate).toHaveBeenCalledWith("", data[0]);
    expect(await screen.findByText("نام لازم است.")).toBeTruthy();
    expect(save).not.toHaveBeenCalled();
    await user.type(editor(), "سحر{Enter}");
    expect(save).toHaveBeenCalledWith("سحر", data[0]);
    await waitFor(() =>
      expect(screen.queryByLabelText("مقدار نام")).toBeNull(),
    );
  });

  it("discards drafts with Escape and the cancel button", async () => {
    const user = userEvent.setup();
    const save = vi.fn();
    render(
      <DataTable {...props} columns={[{ ...nameColumn, edit: { save } }]} />,
    );
    await user.click(edit());
    await user.type(editor(), " X{Escape}");
    expect(screen.queryByLabelText("مقدار نام")).toBeNull();
    await user.click(edit());
    expect(editor()).toHaveProperty("value", "سارا");
    await user.click(button("انصراف"));
    expect(screen.queryByLabelText("مقدار نام")).toBeNull();
    expect(save).not.toHaveBeenCalled();
  });

  it("retains the draft for retry when asynchronous saving fails", async () => {
    const user = userEvent.setup();
    const save = vi
      .fn()
      .mockRejectedValueOnce(new Error("ذخیره نشد."))
      .mockResolvedValueOnce(undefined);
    render(
      <DataTable {...props} columns={[{ ...nameColumn, edit: { save } }]} />,
    );
    await user.click(edit());
    await user.clear(editor());
    await user.type(editor(), "رویا");
    await user.click(button("ذخیره"));
    expect(editor()).toHaveProperty("value", "رویا");
    await user.click(button("ذخیره"));
    expect(save).toHaveBeenCalledTimes(2);
    expect(save).toHaveBeenLastCalledWith("رویا", data[0]);
    await waitFor(() =>
      expect(screen.queryByLabelText("مقدار نام")).toBeNull(),
    );
  });
});
