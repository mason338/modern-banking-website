import { describe, expect, it } from "vitest";
import { postsForCategory } from "@/components/site/Blog";

describe("Blog categories", () => {
  it("shows all five screenshot articles without a category", () => {
    expect(postsForCategory()).toHaveLength(5);
  });
  it("shows the two security articles", () => {
    expect(postsForCategory("Security News").map((post) => post.title)).toEqual([
      "The New Face of Scams in the AI Era (and How to Avoid Them)",
      "Smarter, Simpler Ways to Handle Password Updates",
    ]);
  });
  it("includes both jointly categorized business articles", () => {
    expect(postsForCategory("Business Banking News").map((post) => post.title)).toEqual([
      "How to Find and Fix the Small Expenses Draining Your Savings", "Creating a Side Gig - Pros and Cons",
    ]);
  });
  it("includes summer budgeting and both jointly categorized financial tips", () => {
    expect(postsForCategory("Financial Tips").map((post) => post.title)).toEqual([
      "How to Find and Fix the Small Expenses Draining Your Savings", "Easy Tips to Prep Your Budget for Summer Spending", "Creating a Side Gig - Pros and Cons",
    ]);
  });
  it("keeps all articles visible for an unrecognized category", () => {
    expect(postsForCategory("unknown")).toHaveLength(5);
  });
});