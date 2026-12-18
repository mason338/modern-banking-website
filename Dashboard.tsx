import { useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { clearSignedIn } from "@/lib/demo-session";
import {
  ArrowRightCircle, Banknote, CalendarCheck, ChevronDown, ChevronLeft, ChevronRight, ChevronUp, CirclePlus,
  Coffee, Download, Filter, Info, Landmark, MessageCircle, ReceiptText, Search, Send, Shirt, ShoppingBasket,
  UserRound, Wrench, type LucideIcon,
} from "lucide-react";
import {
  ACCOUNT_HOLDER, ACCOUNT_NAME, ACCOUNT_NUMBER_LABEL, AVAILABLE_BALANCE_CENTS, formatMoney, searchTransactions,
  transactions, withBalances, type TransactionCategory,
} from "@/lib/account";

const quickActions: { label: string; Icon: LucideIcon }[] = [
  { label: "Send Money with Zelle", Icon: Send },
  { label: "Pay Bills", Icon: CalendarCheck },
  { label: "View Statements", Icon: ReceiptText },
  { label: "Account Service & Settings", Icon: CirclePlus },
];

const offers: { name: string; back: string; Icon: LucideIcon }[] = [
  { name: "Harvest Table Market", back: "Up to 4.5% back", Icon: ShoppingBasket },
  { name: "Lakeside Coffee Co.", back: "Up to 6% back", Icon: Coffee },
  { name: "Badger Hardware", back: "Up to 8% back", Icon: Wrench },
  { name: "Northwoods Outfitters", back: "Up to 4.5% back", Icon: Shirt },
];

const merchantIcons: Record<string, LucideIcon> = {
  "Harvest Table Market": ShoppingBasket,
  "Lakeside Coffee Co.": Coffee,
  "Badger Hardware": Wrench,
  "Northwoods Outfitters": Shirt,
  "Dairyland Grocers": ShoppingBasket,
  "Payroll Deposit": Landmark,
};

const categories: TransactionCategory[] = ["Purchase", "Transfer", "Deposit"];
const rows = withBalances(transactions, AVAILABLE_BALANCE_CENTS);

function TopBar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const signOut = () => {
    clearSignedIn();
    void navigate({ to: "/" });
  };
  return (
    <div className="bg-background">
      <div className="mx-auto flex h-[72px] max-w-[1180px] items-center justify-between gap-3 px-4 sm:px-6">
        <Link
          to="/"
          className="flex h-11 items-center gap-1 rounded-[3px] border-2 border-navy px-4 text-[17px] text-navy transition-colors hover:bg-navy hover:text-primary-foreground"
        >
          <ChevronLeft className="size-4" strokeWidth={3} /> Back
        </Link>
        <div className="flex min-w-0 items-center">
          <button type="button" className="hidden items-center gap-2 pr-4 text-[16px] text-foreground hover:text-brand-orange sm:flex">
            <MessageCircle className="size-5 text-brand-orange" /> Need help?
          </button>
          <span className="hidden h-7 w-px bg-border sm:block" />
          <div className="relative min-w-0 sm:pl-3">
            <button
              type="button"
              aria-haspopup="menu"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="flex min-w-0 items-center gap-2 text-[16px] text-foreground"
            >
              <span className="flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-teal-soft text-navy">
                <UserRound className="mt-2 size-9 fill-navy" />
              </span>
              <span className="truncate">{ACCOUNT_HOLDER}</span>
              <ChevronDown className="size-5 shrink-0" />
            </button>
            {open && (
              <div role="menu" className="absolute right-0 z-20 mt-2 w-44 rounded-[3px] border border-border bg-popover py-1 shadow-md">
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => signOut()}
                  className="block w-full px-4 py-2 text-left text-[14px] text-navy hover:bg-teal-mist"
                >
                  Sign out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function BalanceBanner() {
  const [dollars = "$0", cents = "00"] = formatMoney(AVAILABLE_BALANCE_CENTS).split(".");
  return (
    <section aria-label="Account summary" className="bg-linear-to-br from-navy-deep via-navy to-teal-dark text-primary-foreground">
      <div className="mx-auto flex max-w-[1180px] items-center gap-2 px-2 py-10 sm:px-4 md:py-[68px]">
        <ChevronLeft className="hidden size-12 shrink-0 opacity-40 md:block" strokeWidth={1} aria-hidden="true" />
        <div className="grid min-w-0 flex-1 gap-8 px-2 text-center md:grid-cols-[1fr_auto_1fr] md:items-center md:text-left">
          <div className="min-w-0">
            <h1 className="text-[26px] leading-tight font-light">{ACCOUNT_NAME}</h1>
            <p className="mt-2 text-[13px]">{ACCOUNT_NUMBER_LABEL}</p>
            <button type="button" className="mt-3 inline-flex items-center gap-1.5 text-[12.5px] tracking-wide uppercase hover:text-brand-orange-light">
              <Info className="size-4" /> View details
            </button>
          </div>
          <div className="text-center">
            <p className="text-[13px]">Available Balance</p>
            <p className="mt-2 flex items-start justify-center font-extralight" aria-label={`Available balance ${formatMoney(AVAILABLE_BALANCE_CENTS)}`}>
              <span className="mt-1 text-[26px] sm:mt-2 sm:text-[30px]">$</span>
              <span className="text-[52px] leading-none sm:text-[68px]">{dollars.slice(1)}</span>
              <span className="mt-1 ml-1 text-[22px] sm:text-[28px]">{cents}</span>
            </p>
          </div>
          <div className="md:justify-self-end">
            <button
              type="button"
              className="h-12 rounded-[3px] border-2 border-primary-foreground px-6 text-[18px] transition-colors hover:bg-brand-orange hover:border-brand-orange"
            >
              Transfer money
            </button>
          </div>
        </div>
        <ChevronRight className="hidden size-12 shrink-0 opacity-40 md:block" strokeWidth={1} aria-hidden="true" />
      </div>
    </section>
  );
}

function QuickActions() {
  return (
    <div className="grid grid-cols-2 gap-x-2 gap-y-4 rounded-[3px] bg-card px-4 py-5 shadow-sm lg:flex lg:justify-around">
      {quickActions.map(({ label, Icon }) => (
        <button key={label} type="button" className="group flex min-w-0 items-center gap-2 text-left text-[14.5px] font-semibold text-navy sm:text-[15.5px]">
          <Icon className="size-5 shrink-0 text-brand-orange" />
          <span className="min-w-0 group-hover:underline">{label}</span>
        </button>
      ))}
    </div>
  );
}

function ShoppingCredits() {
  const [open, setOpen] = useState(true);
  return (
    <section className="rounded-[3px] border border-border bg-card">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-4">
        <h2 className="flex min-w-0 items-center gap-2.5 text-[19px] text-foreground">
          <Banknote className="size-6 shrink-0" /> <span className="truncate">Credits for Shopping</span>
        </h2>
        <button type="button" aria-expanded={open} onClick={() => setOpen((v) => !v)} className="flex items-center gap-2 text-[15px] text-teal-dark hover:underline">
          {open ? "Show less" : "Show more"} {open ? <ChevronUp className="size-4" /> : <ChevronDown className="size-4" />}
        </button>
      </div>
      {open && (
        <div className="grid gap-2 border-t border-border p-3 sm:grid-cols-2 lg:grid-cols-5">
          {offers.map(({ name, back, Icon }) => (
            <div key={name} className="flex items-center gap-3 border border-border bg-card px-3 py-3 shadow-xs">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-teal-mist text-brand-orange">
                <Icon className="size-6" />
              </span>
              <div className="min-w-0 text-[12.5px]">
                <p className="truncate text-muted-foreground">{name}</p>
                <p className="text-foreground">{back}</p>
                <button type="button" className="text-teal-dark hover:underline">Get Savings</button>
              </div>
            </div>
          ))}
          <button type="button" className="flex items-center justify-center gap-2 border border-border bg-card px-3 py-4 text-[16px] text-teal-dark shadow-xs hover:underline">
            View All Offers <ArrowRightCircle className="size-6 fill-navy text-primary-foreground" />
          </button>
        </div>
      )}
    </section>
  );
}

function Transactions() {
  const [query, setQuery] = useState("");
  const [filterOpen, setFilterOpen] = useState(false);
  const [category, setCategory] = useState<TransactionCategory | null>(null);
  const visible = searchTransactions(rows, query, category ?? undefined);

  return (
    <section aria-labelledby="past-transactions">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id="past-transactions" className="text-[18px] text-foreground">Past transactions</h2>
        <button type="button" className="flex items-center gap-2 text-[15.5px] text-teal-dark hover:underline">
          <Download className="size-5" /> Download transactions
        </button>
      </div>

      <div className="mt-4 grid grid-cols-[minmax(0,1fr)_auto] gap-3">
        <label className="flex h-12 min-w-0 items-center gap-3 rounded-[3px] bg-card px-3 shadow-sm">
          <Search className="size-5 shrink-0 text-foreground" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search transactions"
            placeholder="Search amount, date, check # or transaction description"
            className="min-w-0 flex-1 bg-transparent text-[15px] text-foreground outline-hidden placeholder:text-muted-foreground"
          />
        </label>
        <button
          type="button"
          aria-expanded={filterOpen}
          onClick={() => setFilterOpen((v) => !v)}
          className="flex h-12 items-center justify-center gap-2 rounded-[3px] bg-card px-5 text-[16px] font-semibold text-navy shadow-sm hover:text-brand-orange sm:w-[170px]"
        >
          <Filter className="size-5" /> Filter
        </button>
      </div>

      {filterOpen && (
        <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {([null, ...categories] as const).map((c) => (
            <button
              key={c ?? "all"}
              type="button"
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
              className={`rounded-full border px-4 py-1.5 text-[13.5px] ${category === c ? "border-navy bg-navy text-primary-foreground" : "border-border bg-card text-navy hover:border-navy"}`}
            >
              {c ?? "All"}
            </button>
          ))}
        </div>
      )}

      <div className="mt-5 hidden grid-cols-[70px_minmax(0,1fr)_130px_120px_130px] gap-3 px-6 pb-3 text-[12px] font-semibold tracking-wide text-foreground uppercase md:grid">
        <span>Date</span>
        <span className="pl-[68px]">Description</span>
        <span>Category</span>
        <span className="text-right">Amount</span>
        <span className="text-right">Balance</span>
      </div>

      <ul className="mt-4 rounded-[3px] bg-card shadow-sm md:mt-0">
        {visible.map((t) => {
          const Icon = merchantIcons[t.description] ?? Landmark;
          return (
            <li
              key={t.id}
              className="grid grid-cols-[48px_minmax(0,1fr)_auto] items-center gap-x-3 border-b border-border px-4 py-4 last:border-b-0 md:grid-cols-[70px_minmax(0,1fr)_130px_120px_130px] md:px-6 md:py-5"
            >
              <div className="text-center leading-none text-foreground md:w-[40px]">
                <span className="block text-[12px]">{t.month}</span>
                <span className="mt-1.5 block text-[22px]">{t.day}</span>
              </div>
              <div className="flex min-w-0 items-center gap-4">
                <span className="hidden size-11 shrink-0 items-center justify-center rounded-full bg-teal-mist text-brand-orange sm:flex">
                  <Icon className="size-5" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-[17px] text-foreground md:text-[20px]">{t.description}</p>
                  <p className="text-[13px] text-muted-foreground md:hidden">{t.category}</p>
                </div>
              </div>
              <span className="hidden text-[15.5px] text-foreground md:block">{t.category}</span>
              <div className="text-right md:contents">
                <span className={`block text-[15.5px] md:text-right ${t.amountCents > 0 ? "text-leaf" : "text-foreground"}`}>
                  {t.amountCents > 0 ? "+" : ""}{formatMoney(t.amountCents)}
                </span>
                <span className="block text-[13px] text-muted-foreground md:text-right md:text-[15.5px] md:text-foreground">
                  {formatMoney(t.balanceCents)}
                </span>
              </div>
            </li>
          );
        })}
        {visible.length === 0 && <li className="px-6 py-8 text-center text-[15px] text-muted-foreground">No transactions match your search.</li>}
      </ul>
    </section>
  );
}

export function Dashboard() {
  return (
    <div className="min-h-screen bg-secondary">
      <TopBar />
      <main>
        <BalanceBanner />
        <div className="mx-auto flex max-w-[1180px] flex-col gap-5 px-4 py-5 pb-16 sm:px-6">
          <QuickActions />
          <ShoppingCredits />
          <Transactions />
        </div>
      </main>
    </div>
  );
}
