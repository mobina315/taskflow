import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, it, vi } from "vitest";
import { FilterGroup, Sidebar, PageHeader, Notice, StatCard } from "../index";

afterEach(cleanup);

it("announces feedback and keeps reported numbers and page titles separate", () => {
  render(
    <>
      <PageHeader title="گزارش" eyebrow="هفته قبل" />
      <StatCard label="تعداد" value="۱۷" note="در مجموع" />
      <Notice tone="danger">خطا</Notice>
      <Notice>آماده</Notice>
    </>,
  );
  expect(screen.getByRole("alert").textContent).toBe("خطا");
  expect(screen.getByRole("status").textContent).toBe("آماده");
  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("گزارش");
  expect(screen.getByText("۱۷")).toBeTruthy();
});
it("supports keyboard navigation without pushing routes or changing controlled values", async () => {
  const user = userEvent.setup();
  const select = vi.fn();
  const change = vi.fn();
  render(
    <>
      <Sidebar
        label="صفحه‌ها"
        items={[
          { key: "home", label: "خانه", icon: "⌂" },
          { key: "other", label: "گزارش", icon: "≡" },
        ]}
        active="home"
        onSelect={select}
      />
      <FilterGroup
        label="فیلتر"
        value="all"
        options={[
          { label: "همه", value: "all" },
          { label: "جدید", value: "new" },
        ]}
        onChange={change}
      />
    </>,
  );
  await user.tab();
  expect(document.activeElement?.getAttribute("aria-current")).toBe("page");
  await user.tab();
  await user.keyboard("{Enter}");
  expect(select).toHaveBeenCalledWith("other");
  await user.tab();
  expect(document.activeElement?.getAttribute("aria-pressed")).toBe("true");
  await user.tab();
  await user.keyboard(" ");
  expect(change).toHaveBeenCalledWith("new");
  expect(document.activeElement?.getAttribute("aria-pressed")).toBe("false");
});
