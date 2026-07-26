import { describe, expect, it, vi } from "vitest";

import { getOrSet } from "../src/index.js";

describe("getOrSet", () => {
  it("returns existing values without calling the factory, including undefined", () => {
    const map = new Map<string, number | undefined>([["x", undefined]]);
    const factory = vi.fn<() => number>(() => 1);
    expect(getOrSet(map, "x", factory)).toBeUndefined();
    expect(factory).not.toHaveBeenCalled();
  });
  it("creates and stores missing values", () => {
    const map = new Map<string, number>();
    expect(getOrSet(map, "abc", (key) => key.length)).toBe(3);
    expect(map.get("abc")).toBe(3);
  });
});
