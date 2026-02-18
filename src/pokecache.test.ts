import { describe, it, expect } from "vitest";
import { Cache } from "./pokecache";

describe("Cache", () => {
  it("should store and retrieve a value", () => {
    const cache = new Cache(1000);
    cache.add("key1", "value1");
    expect(cache.get("key1")).toBe("value1");
  });

  it("should return undefined for missing keys", () => {
    const cache = new Cache(1000);
    expect(cache.get("missing")).toBeUndefined();
  });

  it("should reap old entries", () => {
    const cache = new Cache(100); // interval = 100ms

    // old entry is 200ms ago
    cache.add("oldKey", "oldValue", Date.now() - 200);
    // new entry is now
    cache.add("newKey", "newValue");

    // run reap manually
    cache._reapForTest();

    expect(cache.get("oldKey")).toBeUndefined();
    expect(cache.get("newKey")).toBe("newValue");
  });
});
