/** Demo account shown on the personal dashboard. Amounts are in cents. */
export const ACCOUNT_HOLDER = "Natalie Obeng Mason";
export const ACCOUNT_NAME = "360 Checking";
export const ACCOUNT_NUMBER_LABEL = "Checking 360...1234";
export const AVAILABLE_BALANCE_CENTS = 500_000_00;

export type TransactionCategory = "Purchase" | "Transfer" | "Deposit";
export type Transaction = {
  id: string;
  month: string;
  day: string;
  description: string;
  category: TransactionCategory;
  amountCents: number;
};

/** Newest first. */
export const transactions: Transaction[] = [
  { id: "t1", month: "Dec", day: "16", description: "Harvest Table Market", category: "Purchase", amountCents: -12_25 },
  { id: "t2", month: "Dec", day: "16", description: "Lakeside Coffee Co.", category: "Purchase", amountCents: -20_00 },
  { id: "t3", month: "Dec", day: "15", description: "EPAYMENT", category: "Transfer", amountCents: -1_068_16 },
  { id: "t4", month: "Dec", day: "15", description: "Northwoods Outfitters", category: "Purchase", amountCents: -4_00 },
  { id: "t5", month: "Dec", day: "14", description: "Payroll Deposit", category: "Deposit", amountCents: 8_450_00 },
  { id: "t6", month: "Dec", day: "12", description: "Badger Hardware", category: "Purchase", amountCents: -86_40 },
  { id: "t7", month: "Dec", day: "10", description: "Mortgage Payment", category: "Transfer", amountCents: -2_150_00 },
  { id: "t8", month: "Dec", day: "08", description: "Dairyland Grocers", category: "Purchase", amountCents: -143_27 },
];

export function formatMoney(cents: number): string {
  const abs = (Math.abs(cents) / 100).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return `${cents < 0 ? "-" : ""}$${abs}`;
}

/** Adds the balance after each transaction, so the newest row ends at the available balance. */
export function withBalances(list: Transaction[], currentCents: number): (Transaction & { balanceCents: number })[] {
  let running = currentCents;
  return list.map((t) => {
    const row = { ...t, balanceCents: running };
    running -= t.amountCents;
    return row;
  });
}

export function searchTransactions<T extends Transaction>(list: T[], query: string, category?: TransactionCategory): T[] {
  const q = query.trim().toLowerCase();
  return list.filter((t) => {
    if (category && t.category !== category) return false;
    if (!q) return true;
    return [t.description, t.category, `${t.month} ${t.day}`, formatMoney(t.amountCents)].some((v) => v.toLowerCase().includes(q));
  });
}
