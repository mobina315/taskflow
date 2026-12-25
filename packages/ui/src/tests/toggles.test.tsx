import { useState } from "react";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Checkbox, Label, Switch } from "../index";

afterEach(() => cleanup());

describe.each([
  { role: "checkbox", Control: Checkbox },
  { role: "switch", Control: Switch },
])("$role", ({ role, Control }) => {
  it("respects defaultChecked and toggles with Space and its label", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <Label>
        <Control defaultChecked onChange={onChange} /> اعلان‌ها
      </Label>,
    );
    const input = screen.getByRole(role, { name: "اعلان‌ها" });
    expect(input).toHaveProperty("checked", true);
    await user.tab();
    expect(document.activeElement).toBe(input);
    await user.keyboard(" ");
    expect(input).toHaveProperty("checked", false);
    await user.click(screen.getByText("اعلان‌ها"));
    expect(input).toHaveProperty("checked", true);
    expect(onChange).toHaveBeenCalledTimes(2);
  });

  it("provides the native checked state to a controlled parent", async () => {
    const user = userEvent.setup();
    function Controlled() {
      const [checked, setChecked] = useState(false);
      return (
        <Control
          aria-label="اعلان‌ها"
          checked={checked}
          onChange={(event) => setChecked(event.currentTarget.checked)}
        />
      );
    }
    render(<Controlled />);
    const input = screen.getByRole(role);
    await user.click(input);
    expect(input).toHaveProperty("checked", true);
    await user.click(input);
    expect(input).toHaveProperty("checked", false);
  });

  it("does not change or emit a change event when disabled", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<Control aria-label="اعلان‌ها" disabled onChange={onChange} />);
    const input = screen.getByRole(role);
    await user.click(input);
    expect(input).toHaveProperty("checked", false);
    expect(onChange).not.toHaveBeenCalled();
  });
});

it("updates the native indeterminate property independently of checked", () => {
  const { rerender } = render(
    <Checkbox aria-label="انتخاب همه" indeterminate />,
  );
  const checkbox = screen.getByRole("checkbox", { name: "انتخاب همه" });
  expect(checkbox).toHaveProperty("indeterminate", true);
  expect(checkbox).toHaveProperty("checked", false);
  rerender(<Checkbox aria-label="انتخاب همه" indeterminate={false} />);
  expect(checkbox).toHaveProperty("indeterminate", false);
});
