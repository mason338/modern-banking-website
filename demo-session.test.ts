import { describe, expect, it } from "vitest";
import { canSignIn } from "@/lib/demo-session";

describe("demo dashboard login", () => {
  it("opens for any Access ID and password", () => {
    expect(canSignIn("anything", "whatever")).toBe(true);
    expect(canSignIn("natalie", "1")).toBe(true);
  });
  it("stays closed while either box is empty", () => {
    expect(canSignIn("", "whatever")).toBe(false);
    expect(canSignIn("   ", "whatever")).toBe(false);
    expect(canSignIn("anything", "")).toBe(false);
  });
});
