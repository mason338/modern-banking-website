import { describe, expect, it } from "vitest";
import { AVAILABLE_BALANCE_CENTS, formatMoney, searchTransactions, transactions, withBalances } from "@/lib/account";

describe("Dashboard account", () => {
  it("has an available balance of $500,000", () => {
    expect(formatMoney(AVAILABLE_BALANCE_CENTS)).toBe("$500,000.00");
  });
  it("ends the transaction history at the available balance", () => {
    const rows = withBalances(transactions, AVAILABLE_BALANCE_CENTS);
    expect(formatMoney(rows[0]?.balanceCents ?? 0)).toBe("$500,000.00");
    // the newest purchase was $12.25, so the balance before it was $500,012.25
    expect(formatMoney(rows[1]?.balanceCents ?? 0)).toBe("$500,012.25");
  });
  it("finds transactions by description and category", () => {
    expect(searchTransactions(transactions, "epayment").map((t) => t.id)).toEqual(["t3"]);
    expect(searchTransactions(transactions, "", "Deposit").map((t) => t.id)).toEqual(["t5"]);
  });
});
