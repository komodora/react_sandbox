import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { Rating } from "./Rating";

/** 塗りつぶされた星の数 */
function countFilledStars(container: HTMLElement) {
  return container.querySelectorAll("svg.fill-amber-400").length;
}

describe("Rating", () => {
  it("非制御のとき、押した星までが塗られ、onChange に押した点数が渡る", async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    const { container } = render(<Rating defaultValue={1} onChange={handleChange} />);

    await user.click(screen.getByRole("button", { name: "4 点" }));

    expect(countFilledStars(container)).toBe(4);
    expect(handleChange).toHaveBeenCalledWith(4);
  });

  it("制御のとき、押しても親が value を変えない限り表示は変わらない", async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    const { container } = render(<Rating value={2} onChange={handleChange} />);

    await user.click(screen.getByRole("button", { name: "5 点" }));

    expect(handleChange).toHaveBeenCalledWith(5);
    expect(countFilledStars(container)).toBe(2);
  });

  it("制御のとき、親が value を変えると表示が追従する", () => {
    const { container, rerender } = render(<Rating value={2} />);

    rerender(<Rating value={3} />);

    expect(countFilledStars(container)).toBe(3);
  });
});
