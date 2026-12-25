import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ListRow } from "../index";

afterEach(() => cleanup());

describe("ListRow", () => {
  it("renders children as a native button and defaults to non-submit type", () => {
    const onClick = vi.fn();
    render(
      <form>
        <ListRow onClick={onClick}>
          <span>گزارش هفتگی</span>
          <time dateTime="2026-12-25">۲۵ دسامبر ۲۰۲۶</time>
        </ListRow>
      </form>,
    );

    const row = screen.getByRole("button", {
      name: /گزارش هفتگی\s*۲۵ دسامبر ۲۰۲۶/,
    });
    expect(row.localName).toBe("button");
    expect(row.getAttribute("type")).toBe("button");
    expect(row.querySelector("time")?.getAttribute("datetime")).toBe(
      "2026-12-25",
    );
    row.click();
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("preserves native button props including an explicit submit type", () => {
    render(
      <ListRow type="submit" disabled data-testid="row">
        Submit
      </ListRow>,
    );
    const row = screen.getByTestId("row");
    expect(row.getAttribute("type")).toBe("submit");
    expect((row as HTMLButtonElement).disabled).toBe(true);
  });
});
