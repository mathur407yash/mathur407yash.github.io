import { it, expect } from "vitest";
import { answer, topics } from "../src/knowledge";
it("grounds answers and rejects unknown topics", () => {
  expect(topics[answer("What about polling at Accenture?")][3]).toBe(
    "#experience",
  );
  expect(answer("weather forecast")).toBe(-1);
  expect(answer("more details", 3)).toBe(3);
  expect(topics[answer("download resume")][3]).toMatch(/pdf$/);
});
