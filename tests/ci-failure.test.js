import { describe , it , expect } from "vitest";

describe("CI Failure Test", () => {
  it("should fail the test intentionally", () => {
    expect(true).toBe(false);
  });
});
