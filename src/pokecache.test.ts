import { describe, expect, test, vi } from "vitest";
import { Cache } from "./pokecache.js";

describe("Cache", () => {
  test("add/get returns the cached value", () => {
    const cache = new Cache(1_000);
    // avoid background timers in this simple test
    cache.stopReapLoop();

    cache.add("k", "v");
    expect(cache.get<string>("k")).toBe("v");
    expect(cache.get<string>("missing")).toBeUndefined();
  });

  test("reaps (expires) old entries after interval", () => {
    vi.useFakeTimers();

    const cache = new Cache(50);
    cache.add("expire", 123);

    // Advance time beyond the interval to trigger reap
    vi.advanceTimersByTime(60);
    vi.runOnlyPendingTimers();

    expect(cache.get<number>("expire")).toBeUndefined();

    cache.stopReapLoop();
    vi.useRealTimers();
  });
});
