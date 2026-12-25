import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { SearchInput } from "../index";

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe("SearchInput", () => {
  it("edits an initial query and clears it with Escape without losing focus", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <SearchInput
        defaultValue="نسخه"
        placeholder="عبارت را بنویسید"
        aria-label="جستجو"
        onValueChange={onValueChange}
      />,
    );
    const search = screen.getByRole("searchbox", { name: "جستجو" });
    expect(search).toHaveProperty("value", "نسخه");
    expect(search).toHaveProperty("placeholder", "عبارت را بنویسید");
    await user.type(search, "{End} v2");
    expect(onValueChange).toHaveBeenLastCalledWith("نسخه v2");
    await user.keyboard("{Escape}");
    expect(search).toHaveProperty("value", "");
    expect(onValueChange).toHaveBeenLastCalledWith("");
    expect(document.activeElement).toBe(search);
  });

  it("keeps the controlled value until the parent accepts each update", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    const field = (value: string) => (
      <SearchInput
        aria-label="جستجو"
        value={value}
        onValueChange={onValueChange}
      />
    );
    const { rerender } = render(field("v"));
    const search = screen.getByRole("searchbox");
    await user.type(search, "{End}2");
    expect(onValueChange).toHaveBeenCalledWith("v2");
    expect(search).toHaveProperty("value", "v");
    rerender(field("v2"));
    expect(search).toHaveProperty("value", "v2");
    await user.keyboard("{Escape}");
    expect(onValueChange).toHaveBeenLastCalledWith("");
    expect(search).toHaveProperty("value", "v2");
    rerender(field(""));
    expect(search).toHaveProperty("value", "");
  });

  it("returns focus to the search field after clicking clear", async () => {
    const user = userEvent.setup();
    render(<SearchInput aria-label="جستجو" defaultValue="متن" />);
    const input = screen.getByRole("searchbox");
    await user.click(screen.getByRole("button", { name: /پاک کردن/ }));
    expect(input).toHaveProperty("value", "");
    expect(document.activeElement).toBe(input);
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("does not clear or edit disabled and read-only queries", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    const { rerender } = render(
      <SearchInput disabled defaultValue="متن" onValueChange={onValueChange} />,
    );
    const input = screen.getByRole("searchbox");
    await user.type(input, "x");
    await user.click(screen.getByRole("button"));
    rerender(
      <SearchInput readOnly defaultValue="متن" onValueChange={onValueChange} />,
    );
    await user.type(input, "x{Escape}");
    expect(input).toHaveProperty("value", "متن");
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it("reports edits immediately but searches only after 300 ms of inactivity by default", () => {
    vi.useFakeTimers();
    const onValueChange = vi.fn();
    const onSearch = vi.fn();
    render(
      <SearchInput
        aria-label="جستجو"
        onValueChange={onValueChange}
        onSearch={onSearch}
      />,
    );
    const search = screen.getByRole("searchbox");
    fireEvent.change(search, { target: { value: "a" } });
    vi.advanceTimersByTime(200);
    fireEvent.change(search, { target: { value: "ab" } });
    expect(onValueChange.mock.calls).toEqual([["a"], ["ab"]]);
    vi.advanceTimersByTime(299);
    expect(onSearch).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1);
    expect(onSearch.mock.calls).toEqual([["ab"]]);
  });

  it("replaces a pending search with the empty query on Escape and honors custom delay", () => {
    vi.useFakeTimers();
    const onSearch = vi.fn();
    render(<SearchInput aria-label="جستجو" delay={50} onSearch={onSearch} />);
    const search = screen.getByRole("searchbox");
    fireEvent.change(search, { target: { value: "متن" } });
    vi.advanceTimersByTime(30);
    fireEvent.keyDown(search, { key: "Escape" });
    vi.advanceTimersByTime(49);
    expect(onSearch).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1);
    expect(onSearch.mock.calls).toEqual([[""]]);
  });

  it("cancels a pending search on unmount", () => {
    vi.useFakeTimers();
    const onSearch = vi.fn();
    const { unmount } = render(
      <SearchInput aria-label="جستجو" onSearch={onSearch} />,
    );
    fireEvent.change(screen.getByRole("searchbox"), {
      target: { value: "فارسی" },
    });
    unmount();
    vi.advanceTimersByTime(300);
    expect(onSearch).not.toHaveBeenCalled();
  });
});
