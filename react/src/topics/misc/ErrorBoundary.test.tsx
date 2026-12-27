import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";

import { ErrorBoundary } from "./ErrorBoundary";

function Bomb({ shouldThrow }: { shouldThrow: boolean }) {
  if (shouldThrow) {
    throw new Error("爆発した");
  }
  return <p>正常</p>;
}

function Harness() {
  const [shouldThrow, setShouldThrow] = useState(true);
  return (
    <ErrorBoundary
      fallback={(error, reset) => (
        <button
          type="button"
          onClick={() => {
            setShouldThrow(false);
            reset();
          }}
        >
          {error.message}：やり直す
        </button>
      )}
    >
      <Bomb shouldThrow={shouldThrow} />
    </ErrorBoundary>
  );
}

describe("ErrorBoundary", () => {
  it("子が描画中にエラーを投げると、fallback にエラーを渡して表示する", () => {
    // React が受け止めたエラーをコンソールに出すので、テストの出力を汚さないよう黙らせる
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.spyOn(console, "info").mockImplementation(() => {});

    render(<Harness />);

    expect(screen.getByRole("button", { name: "爆発した：やり直す" })).toBeInTheDocument();
  });

  it("reset を呼ぶと、子をもう一度描画する", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.spyOn(console, "info").mockImplementation(() => {});
    const user = userEvent.setup();

    render(<Harness />);
    await user.click(screen.getByRole("button", { name: "爆発した：やり直す" }));

    expect(screen.getByText("正常")).toBeInTheDocument();
  });
});
