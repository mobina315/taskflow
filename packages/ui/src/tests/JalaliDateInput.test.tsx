import { useState } from "react";
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Dialog } from "radix-ui";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  JalaliDateInput,
  type JalaliDateInputProps,
} from "../components/calendar";
import { FormField } from "../components/forms";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

function Field({
  value: initial = "",
  ...props
}: Partial<JalaliDateInputProps>) {
  const [value, setValue] = useState(initial);
  return (
    <FormField label="تاریخ تحویل" hint="سال/ماه/روز">
      <JalaliDateInput
        {...props}
        value={value}
        onChange={(iso) => {
          setValue(iso);
          props.onChange?.(iso);
        }}
      />
    </FormField>
  );
}

describe("JalaliDateInput", () => {
  it("accepts mixed digits, keeps the field label and emits only the canonical date", async () => {
    const user = userEvent.setup();
    const change = vi.fn();
    render(<Field onChange={change} />);
    const input = screen.getByRole("textbox", {
      name: "تاریخ تحویل",
      description: "سال/ماه/روز",
    });
    await user.click(screen.getByText("تاریخ تحویل"));
    expect(document.activeElement).toBe(input);
    await user.keyboard("۱۴۰۳0101");
    expect(input).toHaveProperty("value", "۱۴۰۳/۰۱/۰۱");
    expect(change.mock.calls).toEqual([["2024-03-20"]]);
    await user.clear(input);
    expect(change).toHaveBeenLastCalledWith("");
    await user.type(input, "1403/12/30");
    expect(change).toHaveBeenLastCalledWith("2025-03-20");
  });

  it("clears stale state immediately and blocks submission of a partial or impossible optional date", async () => {
    const user = userEvent.setup();
    const change = vi.fn();
    const submit = vi.fn();
    render(
      <form
        onSubmit={(event) => {
          event.preventDefault();
          submit();
        }}
      >
        <Field value="2024-03-20" onChange={change} />
        <button type="submit">ثبت</button>
      </form>,
    );
    const input = screen.getByRole<HTMLInputElement>("textbox");
    const save = screen.getByRole("button", { name: "ثبت" });
    await user.click(input);
    await user.keyboard("{End}{Backspace}");
    expect(change).toHaveBeenLastCalledWith("");
    expect(input.validity.valid).toBe(false);
    await user.click(save);
    expect(input.value).toBe("۱۴۰۳/۰۱/۰");
    expect(input.getAttribute("aria-invalid")).toBe("true");
    expect(submit).not.toHaveBeenCalled();
    await user.clear(input);
    await user.paste("۱۴۰۲/۱۲/۳۰");
    await user.click(save);
    expect(submit).not.toHaveBeenCalled();
    expect(screen.getByRole("alert").textContent).toContain("تاریخ شمسی معتبر");
    await user.clear(input);
    await user.click(save);
    expect(submit).toHaveBeenCalledTimes(1);
  });

  it("enforces required and min/max, and retains the hint alongside the error", async () => {
    const user = userEvent.setup();
    const change = vi.fn();
    render(
      <Field required min="2024-03-20" max="2024-03-22" onChange={change} />,
    );
    const input = screen.getByRole<HTMLInputElement>("textbox");
    expect(input.validity.valueMissing).toBe(true);
    await user.type(input, "14030104");
    expect(input.validity.customError).toBe(true);
    expect(
      screen.getByRole("textbox", {
        description: /سال\/ماه\/روز.*۱۴۰۳\/۰۱\/۰۳/,
      }),
    ).toBe(input);
    expect(change).not.toHaveBeenCalled();
    await user.clear(input);
    await user.type(input, "14030103");
    expect(input.validity.valid).toBe(true);
    expect(change).toHaveBeenLastCalledWith("2024-03-22");
  });

  it("tracks parent updates, disabled state and FormField error attributes", () => {
    const field = (value: string) => (
      <FormField id="due" label="مهلت" error="مهلت معتبر نیست">
        <JalaliDateInput disabled value={value} onChange={vi.fn()} />
      </FormField>
    );
    const { rerender } = render(field("2024-03-20"));
    const input = screen.getByRole("textbox", {
      name: "مهلت",
      description: "مهلت معتبر نیست",
    });
    expect(input.id).toBe("due");
    expect(input.getAttribute("aria-invalid")).toBe("true");
    expect(input).toHaveProperty("disabled", true);
    expect(
      screen.getByRole("button", { name: "انتخاب از تقویم" }),
    ).toHaveProperty("disabled", true);
    rerender(field("2025-03-21"));
    expect(input).toHaveProperty("value", "۱۴۰۴/۰۱/۰۱");
  });

  it("opens inside a dialog, selects by keyboard and dismisses only the calendar on Escape", async () => {
    vi.stubGlobal(
      "ResizeObserver",
      class {
        observe() {}
        unobserve() {}
        disconnect() {}
      },
    );
    const user = userEvent.setup();
    render(
      <Dialog.Root defaultOpen>
        <Dialog.Content aria-describedby={undefined}>
          <Dialog.Title>ویرایش</Dialog.Title>
          <Field value="2024-03-20" />
        </Dialog.Content>
      </Dialog.Root>,
    );
    const input = screen.getByRole("textbox");
    await user.click(input);
    await user.keyboard("{Alt>}{ArrowDown}{/Alt}");
    expect(document.activeElement).toBe(
      await screen.findByRole("gridcell", { selected: true }),
    );
    await user.keyboard("{ArrowLeft}{Enter}");
    await waitFor(() => expect(document.activeElement).toBe(input));
    expect(input).toHaveProperty("value", "۱۴۰۳/۰۱/۰۲");
    await user.click(screen.getByRole("button", { name: "انتخاب از تقویم" }));
    await screen.findByRole("grid");
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("grid")).toBeNull();
    expect(screen.getByRole("dialog", { name: "ویرایش" })).toBeTruthy();
  });
});
