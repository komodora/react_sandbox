import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { useStopwatch } from "./useStopwatch";

describe("useStopwatch", () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ["setInterval", "clearInterval", "performance"] });
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("動かすと、経過した時間だけ elapsedMs が増える", () => {
    const { result } = renderHook(() => useStopwatch());

    act(() => result.current.start());
    act(() => vi.advanceTimersByTime(1000));

    expect(result.current.isRunning).toBe(true);
    expect(result.current.elapsedMs).toBeCloseTo(1000, -2);
  });

  it("止めている間は時間が進まず、再開すると止めた時点から数え直す", () => {
    const { result } = renderHook(() => useStopwatch());

    act(() => result.current.start());
    act(() => vi.advanceTimersByTime(500));
    act(() => result.current.stop());
    act(() => vi.advanceTimersByTime(2000));
    const stoppedAt = result.current.elapsedMs;
    act(() => result.current.start());
    act(() => vi.advanceTimersByTime(500));

    expect(stoppedAt).toBeCloseTo(500, -2);
    expect(result.current.elapsedMs).toBeCloseTo(1000, -2);
  });

  it("リセットすると、止まって 0 に戻る", () => {
    const { result } = renderHook(() => useStopwatch());

    act(() => result.current.start());
    act(() => vi.advanceTimersByTime(500));
    act(() => result.current.reset());

    expect(result.current.isRunning).toBe(false);
    expect(result.current.elapsedMs).toBe(0);
  });
});
