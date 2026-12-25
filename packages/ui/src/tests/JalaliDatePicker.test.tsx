import { useState } from "react";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  formatJalali,
  isValidIso,
  JalaliDatePicker,
  jalaliToIso,
  parseJalaliInput,
  todayIso,
} from "../components/calendar";

afterEach(cleanup);

const nowruz = "2024-03-20";

function Picker() {
  const [value, setValue] = useState(nowruz);
  return <JalaliDatePicker value={value} onChange={setValue} />;
}

describe("Persian date conversion", () => {
  it("round-trips date-only values at Nowruz, leap day and Gregorian month boundaries", () => {
    for (const [iso, jalali] of [
      [nowruz, "۱۴۰۳/۰۱/۰۱"],
      ["2025-03-20", "۱۴۰۳/۱۲/۳۰"],
      ["2025-03-21", "۱۴۰۴/۰۱/۰۱"],
      ["2024-02-29", "۱۴۰۲/۱۲/۱۰"],
    ]) {
      expect(formatJalali(iso)).toBe(jalali);
      expect(parseJalaliInput(jalali)).toBe(iso);
    }
    expect(parseJalaliInput("١٤٠٣/01/۰۱")).toBe(nowruz);
    expect(todayIso(new Date(2024, 2, 20, 23, 59))).toBe(nowruz);
  });

  it("rejects malformed dates instead of rolling them into the next month", () => {
    expect(isValidIso("2023-02-29")).toBe(false);
    expect(isValidIso("2024-03-20T00:00:00Z")).toBe(false);
    expect(jalaliToIso(1402, 12, 30)).toBeNull();
    expect(parseJalaliInput("۱۴۰۳/۰۷/۳۱")).toBeNull();
    expect(parseJalaliInput("140301011")).toBeNull();
  });
});

describe("JalaliDatePicker", () => {
  it("starts on Saturday and moves a single tab stop in RTL across months", async () => {
    const user = userEvent.setup();
    render(<Picker />);
    expect(
      screen.getAllByRole("columnheader")[0].getAttribute("aria-label"),
    ).toBe("شنبه");
    const selected = screen.getByRole("gridcell", { selected: true });
    expect(
      screen.getAllByRole("gridcell").filter((cell) => cell.tabIndex === 0),
    ).toEqual([selected]);
    await user.click(selected);
    await user.keyboard("{ArrowRight}");
    expect(document.activeElement).toBe(
      screen.getByRole("gridcell", { name: /۲۹ اسفند ۱۴۰۲/ }),
    );
    await user.keyboard("{ArrowLeft}{End}");
    expect(document.activeElement).toBe(
      screen.getByRole("gridcell", { name: /جمعه ۳ فروردین/ }),
    );
    await user.keyboard("{Home}{ArrowDown}{Enter}");
    expect(screen.getByRole("gridcell", { selected: true }).textContent).toBe(
      "۴",
    );
    await user.keyboard("{PageDown}{Shift>}{PageDown}{/Shift}");
    expect(document.activeElement).toBe(
      screen.getByRole("gridcell", { name: / ۴ اردیبهشت ۱۴۰۴$/ }),
    );
  });

  it("uses inclusive bounds for empty values, arrow navigation, days and today", async () => {
    const user = userEvent.setup();
    const change = vi.fn();
    render(
      <JalaliDatePicker
        value=""
        onChange={change}
        min={nowruz}
        max="2024-03-22"
      />,
    );
    expect(screen.getByRole("button", { name: "ماه قبل" })).toHaveProperty(
      "disabled",
      true,
    );
    expect(screen.getByRole("button", { name: "ماه بعد" })).toHaveProperty(
      "disabled",
      true,
    );
    expect(screen.getByRole("button", { name: "امروز" })).toHaveProperty(
      "disabled",
      todayIso() < nowruz || todayIso() > "2024-03-22",
    );
    await user.click(screen.getByRole("gridcell", { name: / ۴ فروردین/ }));
    expect(change).not.toHaveBeenCalled();
    await user.click(screen.getByRole("gridcell", { name: / ۱ فروردین/ }));
    await user.keyboard("{ArrowRight}{ArrowDown}{Enter}");
    expect(change.mock.calls).toEqual([[nowruz], ["2024-03-22"]]);
  });

  it("navigates via selects and provides today and clear without submitting", async () => {
    const user = userEvent.setup();
    const change = vi.fn();
    const { rerender } = render(
      <JalaliDatePicker value={nowruz} onChange={change} />,
    );
    await user.selectOptions(
      screen.getByRole("combobox", { name: "سال" }),
      "1404",
    );
    await user.selectOptions(
      screen.getByRole("combobox", { name: "ماه" }),
      "2",
    );
    expect(screen.getByRole("grid", { name: "اردیبهشت ۱۴۰۴" })).toBeTruthy();
    await user.click(screen.getByRole("button", { name: "امروز" }));
    await user.click(screen.getByRole("button", { name: "پاک کردن" }));
    expect(change.mock.calls).toEqual([[todayIso()], [""]]);
    rerender(
      <JalaliDatePicker
        required
        disabled
        value="2025-03-21"
        onChange={change}
      />,
    );
    expect(screen.queryByRole("button", { name: "پاک کردن" })).toBeNull();
    expect(screen.getByRole("gridcell", { selected: true })).toHaveProperty(
      "disabled",
      true,
    );
    expect(screen.getByRole("combobox", { name: "ماه" })).toHaveProperty(
      "disabled",
      true,
    );
  });
});
