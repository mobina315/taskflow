import { useState } from "react";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import { FormField, Input, Label, Select, Textarea } from "../index";

afterEach(() => cleanup());

describe("Label and FormField", () => {
  it("focuses the associated input and allows typing Persian and Latin text", async () => {
    const user = userEvent.setup();
    render(
      <>
        <Label htmlFor="name">نام</Label>
        <Input id="name" defaultValue="نسخه" />
      </>,
    );
    const input = screen.getByRole("textbox", { name: "نام" });
    await user.click(screen.getByText("نام"));
    expect(document.activeElement).toBe(input);
    await user.keyboard("{End} v2");
    expect(input).toHaveProperty("value", "نسخه v2");
  });

  it("associates the visible label and hint, announces errors, then clears validation state", () => {
    const field = (error?: string, hint?: string) => (
      <FormField id="email" label="ایمیل" hint={hint} error={error}>
        <Input type="email" />
      </FormField>
    );
    const { rerender } = render(field(undefined, "نشانی کامل"));
    const input = screen.getByRole("textbox", {
      name: "ایمیل",
      description: "نشانی کامل",
    });
    expect(input.id).toBe("email");
    expect(input.getAttribute("aria-invalid")).not.toBe("true");

    rerender(field("ایمیل معتبر نیست", "نشانی کامل"));
    expect(screen.getByRole("alert").textContent).toBe("ایمیل معتبر نیست");
    expect(
      screen.getByRole("textbox", { description: "ایمیل معتبر نیست" }),
    ).toBe(input);
    expect(input.getAttribute("aria-invalid")).toBe("true");

    rerender(field());
    expect(screen.queryByRole("alert")).toBeNull();
    expect(input.getAttribute("aria-invalid")).not.toBe("true");
    expect(input.hasAttribute("aria-describedby")).toBe(false);
  });

  it("retains a control’s existing description alongside the field hint", () => {
    render(
      <>
        <span id="format">متن ساده</span>
        <FormField id="notes" label="یادداشت" hint="دو خط">
          <Textarea aria-describedby="format" />
        </FormField>
      </>,
    );
    const notes = screen.getByRole("textbox", {
      name: "یادداشت",
      description: "متن ساده دو خط",
    });
    expect(notes.id).toBe("notes");
  });
});

describe("Native controls", () => {
  it("accepts multiline edits in a controlled textarea", async () => {
    const user = userEvent.setup();
    function Notes() {
      const [value, setValue] = useState("");
      return (
        <Textarea
          aria-label="پیام"
          value={value}
          onChange={(event) => setValue(event.currentTarget.value)}
        />
      );
    }
    render(<Notes />);
    const notes = screen.getByRole("textbox", { name: "پیام" });
    await user.type(notes, "یک{Enter}two");
    expect(notes).toHaveProperty("value", "یک\ntwo");
  });

  it("selects enabled options and preserves the selected value for form submission", async () => {
    const user = userEvent.setup();
    render(
      <form aria-label="تنظیمات">
        <FormField id="language" label="زبان">
          <Select name="language" defaultValue="fa">
            <option value="fa">فارسی</option>
            <option value="en">انگلیسی</option>
            <option value="ar" disabled>
              عربی
            </option>
          </Select>
        </FormField>
      </form>,
    );
    const select = screen.getByRole("combobox", { name: "زبان" });
    expect(select).toHaveProperty("value", "fa");
    await user.selectOptions(select, "en");
    await user.selectOptions(select, "ar");
    expect(select).toHaveProperty("value", "en");
    const form = screen.getByRole<HTMLFormElement>("form");
    expect(new FormData(form).get("language")).toBe("en");
  });

  it("prevents changes to disabled and read-only fields", async () => {
    const user = userEvent.setup();
    render(
      <>
        <Input aria-label="نام" disabled defaultValue="سارا" />
        <Textarea aria-label="متن" readOnly defaultValue="یادداشت" />
        <Select aria-label="زبان" disabled defaultValue="fa">
          <option value="fa">فارسی</option>
          <option value="en">انگلیسی</option>
        </Select>
      </>,
    );
    const input = screen.getByRole("textbox", { name: "نام" });
    const textarea = screen.getByRole("textbox", { name: "متن" });
    const select = screen.getByRole("combobox");
    await user.type(input, "x");
    await user.type(textarea, "x");
    await user.selectOptions(select, "en");
    expect(input).toHaveProperty("value", "سارا");
    expect(textarea).toHaveProperty("value", "یادداشت");
    expect(select).toHaveProperty("value", "fa");
  });
});
