import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  Badge,
  Button,
  Card,
  Heading,
  Progress,
  Separator,
  Skeleton,
  Spinner,
  Text,
} from "../index";

afterEach(() => cleanup());

describe("Button", () => {
  it("supports keyboard activation without submitting a surrounding form by default", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    const onSubmit = vi.fn((event) => event.preventDefault());
    render(
      <form onSubmit={onSubmit}>
        <Button onClick={onClick}>ذخیره</Button>
      </form>,
    );

    await user.tab();
    expect(document.activeElement).toBe(
      screen.getByRole("button", { name: "ذخیره" }),
    );
    await user.keyboard("{Enter} ");
    expect(onClick).toHaveBeenCalledTimes(2);
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("blocks disabled and busy actions and restores the original label when finished", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    const { rerender } = render(
      <Button disabled onClick={onClick}>
        ذخیره
      </Button>,
    );
    await user.click(screen.getByRole("button"));
    rerender(
      <Button loading loadingLabel="در حال ذخیره" onClick={onClick}>
        ذخیره
      </Button>,
    );
    const busy = screen.getByRole("button", { name: "در حال ذخیره" });
    expect(busy.getAttribute("aria-busy")).toBe("true");
    await user.click(busy);
    expect(onClick).not.toHaveBeenCalled();

    rerender(<Button onClick={onClick}>ذخیره</Button>);
    await user.click(screen.getByRole("button", { name: "ذخیره" }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("preserves a single link and marks it unavailable when loading asChild", () => {
    const child = <a href="#details">جزئیات</a>;
    const { rerender } = render(<Button asChild>{child}</Button>);
    const link = screen.getByRole("link", { name: "جزئیات" });
    expect(link.getAttribute("href")).toBe("#details");
    expect(screen.queryByRole("button")).toBeNull();
    rerender(
      <Button asChild loading>
        {child}
      </Button>,
    );
    expect(link.getAttribute("aria-disabled")).toBe("true");
    expect(link.getAttribute("aria-busy")).toBe("true");
    expect(link.tabIndex).toBe(-1);
  });
});

describe("Display and typography", () => {
  it("groups mixed-direction text, a status and a linked badge in a named card", () => {
    render(
      <Card role="region" aria-label="نسخه" dir="rtl">
        <Badge tone="success" dot>
          تأیید شد
        </Badge>
        <Badge asChild>
          <a href="#notes">توضیحات v2.1</a>
        </Badge>
      </Card>,
    );
    const card = screen.getByRole("region", { name: "نسخه" });
    expect(card.dir).toBe("rtl");
    expect(card.contains(screen.getByText("تأیید شد"))).toBe(true);
    expect(
      screen.getByRole("link", { name: "توضیحات v2.1" }).getAttribute("href"),
    ).toBe("#notes");
  });

  it.each([1, 2, 3, 4, 5, 6] as const)(
    "uses heading rank %i independently of size",
    (level) => {
      render(
        <Heading size="xs" level={level}>
          عنوان
        </Heading>,
      );
      expect(
        screen.getByRole("heading", { level, name: "عنوان" }).localName,
      ).toBe(`h${level}`);
    },
  );

  it.each(["p", "span", "small"] as const)(
    "uses the requested %s text element",
    (as) => {
      render(
        <Text as={as} tone="muted">
          یادداشت
        </Text>,
      );
      expect(screen.getByText("یادداشت").localName).toBe(as);
    },
  );

  it("only announces meaningful separators and exposes their orientation", () => {
    const { rerender } = render(<Separator decorative />);
    expect(screen.queryByRole("separator")).toBeNull();
    for (const orientation of ["horizontal", "vertical"] as const) {
      rerender(<Separator decorative={false} orientation={orientation} />);
      expect(
        screen.getByRole("separator").getAttribute("aria-orientation"),
      ).toBe(orientation);
    }
  });
});

describe("Loading feedback", () => {
  it("announces the labelled spinner once and hides decorative placeholders", () => {
    render(
      <>
        <Spinner label="در حال بارگذاری" />
        <Spinner data-testid="decorative-spinner" />
        <Skeleton data-testid="placeholder" />
      </>,
    );
    expect(screen.getByRole("status").textContent).toBe("در حال بارگذاری");
    expect(
      screen.getByTestId("decorative-spinner").getAttribute("aria-hidden"),
    ).toBe("true");
    expect(screen.getByTestId("placeholder").getAttribute("aria-hidden")).toBe(
      "true",
    );
  });

  it.each([
    { value: 0, max: undefined, current: 0 },
    { value: 100, max: undefined, current: 100 },
    { value: 3, max: 5, current: 3 },
    { value: -1, max: 5, current: 0 },
    { value: 6, max: 5, current: 5 },
  ])(
    "exposes $value of $max within the progress bounds",
    ({ value, max, current }) => {
      render(<Progress aria-label="بارگذاری" value={value} max={max} />);
      const progress = screen.getByRole("progressbar", { name: "بارگذاری" });
      expect(progress.getAttribute("aria-valuenow")).toBe(String(current));
      expect(progress.getAttribute("aria-valuemin")).toBe("0");
      expect(progress.getAttribute("aria-valuemax")).toBe(String(max ?? 100));
    },
  );
});
