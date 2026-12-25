import { useState } from "react";
import {
  cleanup,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  Button,
  Dialog,
  DropdownMenu,
  Input,
  Popover,
  Sheet,
  Tooltip,
} from "../index";

beforeEach(() => {
  // The positioning primitives observe their anchors; jsdom has no layout engine.
  if (typeof ResizeObserver === "undefined") {
    vi.stubGlobal(
      "ResizeObserver",
      class {
        observe() {}
        unobserve() {}
        disconnect() {}
      },
    );
  }
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe.each([
  { name: "Dialog", Panel: Dialog },
  { name: "Sheet", Panel: Sheet },
])("$name", ({ Panel }) => {
  it("labels the RTL portal, traps focus in both directions and returns it on Escape", async () => {
    const user = userEvent.setup();
    function Controlled() {
      const [open, setOpen] = useState(false);
      return (
        <Panel
          open={open}
          onOpenChange={setOpen}
          title="ویرایش نام"
          description="نام جدید را وارد کنید."
          trigger={<Button>ویرایش</Button>}
          footer={<Button onClick={() => setOpen(false)}>تأیید</Button>}
        >
          <Input aria-label="نام" />
        </Panel>
      );
    }
    const { container } = render(<Controlled />);
    const trigger = screen.getByRole("button", { name: "ویرایش" });
    await user.tab();
    await user.keyboard("{Enter}");
    const panel = await screen.findByRole("dialog", {
      name: "ویرایش نام",
      description: "نام جدید را وارد کنید.",
    });
    expect(container.contains(panel)).toBe(false);
    expect(panel.dir).toBe("rtl");
    expect(panel.lang).toBe("fa");
    expect(panel.getAttribute("aria-modal")).toBe("true");
    const close = within(panel).getByRole("button", { name: "بستن" });
    expect(document.activeElement).toBe(close);
    await user.tab({ shift: true });
    expect(document.activeElement).toBe(
      within(panel).getByRole("button", { name: "تأیید" }),
    );
    await user.tab();
    expect(document.activeElement).toBe(close);
    await user.tab();
    expect(document.activeElement).toBe(within(panel).getByRole("textbox"));
    await user.keyboard("{Escape}");
    await waitFor(() => expect(document.activeElement).toBe(trigger));
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("restores the previously focused control without a registered trigger or description", async () => {
    const user = userEvent.setup();
    function ExternalOpener() {
      const [open, setOpen] = useState(false);
      return (
        <>
          <Button onClick={() => setOpen(true)}>نمایش</Button>
          <Panel open={open} onOpenChange={setOpen} title="راهنما">
            توضیحات
          </Panel>
        </>
      );
    }
    render(<ExternalOpener />);
    const opener = screen.getByRole("button", { name: "نمایش" });
    await user.click(opener);
    const panel = await screen.findByRole("dialog", { name: "راهنما" });
    expect(panel.hasAttribute("aria-describedby")).toBe(false);
    await user.click(within(panel).getByRole("button", { name: "بستن" }));
    await waitFor(() => expect(document.activeElement).toBe(opener));
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("requests dismissal without overriding the controlled value", async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    render(
      <Panel open onOpenChange={onOpenChange} title="راهنما">
        توضیحات
      </Panel>,
    );
    await user.keyboard("{Escape}");
    expect(onOpenChange).toHaveBeenCalledWith(false);
    expect(screen.getByRole("dialog")).toBeTruthy();
  });
});

it.each(["start", "end"] as const)(
  "anchors the RTL sheet at the logical %s edge",
  (side) => {
    render(
      <Sheet side={side} open onOpenChange={vi.fn()} title="گزینه‌ها">
        نمایش
      </Sheet>,
    );
    expect(screen.getByRole("dialog").classList.contains(`${side}-0`)).toBe(
      true,
    );
  },
);

it("moves focus into a labelled non-modal popover and back on Escape", async () => {
  const user = userEvent.setup();
  render(
    <Popover label="ویرایش" trigger={<Button>نمایش</Button>}>
      <Input aria-label="نام" />
    </Popover>,
  );
  const trigger = screen.getByRole("button");
  await user.click(trigger);
  const popup = await screen.findByRole("dialog", { name: "ویرایش" });
  expect(popup.dir).toBe("rtl");
  expect(document.activeElement).toBe(within(popup).getByRole("textbox"));
  await user.keyboard("{Escape}");
  await waitFor(() => expect(document.activeElement).toBe(trigger));
  expect(trigger.getAttribute("aria-expanded")).toBe("false");
});

it("describes the focused trigger with a tooltip until Escape", async () => {
  const user = userEvent.setup();
  render(
    <Tooltip label="میان‌بر Ctrl + K">
      <Button>جست‌وجو</Button>
    </Tooltip>,
  );
  const trigger = screen.getByRole("button", { name: "جست‌وجو" });
  await user.tab();
  const tooltip = await screen.findByRole("tooltip");
  expect(tooltip.textContent).toBe("میان‌بر Ctrl + K");
  expect(trigger.getAttribute("aria-describedby")).toBe(tooltip.id);
  expect(tooltip.closest("[dir]")?.getAttribute("dir")).toBe("rtl");
  await user.keyboard("{Escape}");
  expect(screen.queryByRole("tooltip")).toBeNull();
  expect(document.activeElement).toBe(trigger);
});

it("skips disabled menu actions, selects once by keyboard and restores focus", async () => {
  const user = userEvent.setup();
  const items = [
    { label: "ویرایش", onSelect: vi.fn() },
    { label: "تکثیر", onSelect: vi.fn(), disabled: true },
    { label: "حذف", onSelect: vi.fn(), danger: true },
  ] as const;
  render(<DropdownMenu trigger={<Button>عملیات</Button>} items={items} />);
  const trigger = screen.getByRole("button");
  await user.tab();
  await user.keyboard("{ArrowDown}");
  const menu = await screen.findByRole("menu");
  expect(menu.dir).toBe("rtl");
  const [first, disabled, last] = within(menu).getAllByRole("menuitem");
  expect(disabled.getAttribute("aria-disabled")).toBe("true");
  await waitFor(() => expect(document.activeElement).toBe(first));
  await user.keyboard("{ArrowDown}");
  await waitFor(() => expect(document.activeElement).toBe(last));
  await user.keyboard("{Enter}");
  expect(items[0].onSelect).not.toHaveBeenCalled();
  expect(items[1].onSelect).not.toHaveBeenCalled();
  expect(items[2].onSelect).toHaveBeenCalledTimes(1);
  await waitFor(() => expect(document.activeElement).toBe(trigger));
  expect(screen.queryByRole("menu")).toBeNull();
});
