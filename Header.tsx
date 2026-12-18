import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { canSignIn, markSignedIn } from "@/lib/demo-session";
import { BellRing, ChevronDown, MapPin, Menu, NotebookPen, Search, Vault, X } from "lucide-react";
import { BANK_NAME } from "@/lib/brand";
import { Logo } from "./Logo";
import { MoneyBag } from "./icons";

const utilityLinks = [
  { label: "Blog", href: "#news", Icon: NotebookPen },
  { label: "Locations", href: "#contact", Icon: Vault },
  { label: "Rates", href: "#contact", Icon: MoneyBag },
  { label: "Contact", href: "#contact", Icon: MapPin },
  { label: "Search", href: "#", Icon: Search },
];

const mainNav = [
  { top: "Business", bottom: "Banking", href: "#business" },
  { top: "Personal", bottom: "Banking", href: "#personal" },
  { top: "Mortgages", bottom: "& Personal Loans", href: "#business-loans" },
  { top: "Investments", bottom: "& Trust Services", href: "#education" },
  { top: "Digital Tools", bottom: "& Financial Education", href: "#online-banking" },
  { top: "About", bottom: "Us", href: "#contact" },
];

function LoginBox() {
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const accessId = String(data.get("accessId") ?? "");
    const password = String(data.get("password") ?? "");
    if (!canSignIn(accessId, password)) {
      setMessage("Please enter your Access ID and password.");
      return;
    }
    setMessage("");
    markSignedIn();
    void navigate({ to: "/dashboard" });
  };
  return (
    <form
      onSubmit={onSubmit}
      className="flex w-full flex-col gap-[7px] bg-login-panel px-6 py-[17px] lg:w-[228px]"
      aria-label="Online banking login"
    >
      <div className="relative">
        <select
          name="product"
          aria-label="Online banking type"
          className="h-[27px] w-full appearance-none rounded-[3px] border border-border bg-background pr-6 pl-[6px] text-[11px] text-navy"
          defaultValue="personal"
        >
          <option value="personal">Personal Online Banking</option>
          <option value="business">Business Online Banking</option>
        </select>
        <ChevronDown className="pointer-events-none absolute top-1/2 right-1.5 size-3.5 -translate-y-1/2 text-foreground" />
      </div>
      <input
        name="accessId"
        aria-label="Access ID"
        placeholder="Access ID"
        className="h-[27px] rounded-[3px] border border-border bg-background px-[7px] text-[11px] text-navy placeholder:text-muted-foreground/70"
      />
      <div className="flex">
        <input
          name="password"
          type="password"
          aria-label="Password"
          placeholder="Password"
          className="h-[27px] min-w-0 flex-1 rounded-l-[3px] border border-border bg-background px-[7px] text-[11px] text-navy placeholder:text-muted-foreground/70"
        />
        <button
          type="submit"
          className="h-[29px] -ml-px rounded-r-full rounded-l-none bg-slate-btn px-[14px] text-[12px] font-semibold text-primary-foreground transition-colors hover:bg-navy"
        >
          Login
        </button>
      </div>
      <p className="text-center text-[9.5px] text-link-blue">
        <a href="#" className="hover:underline">New User</a> | <a href="#" className="hover:underline">Forgot Password</a>
      </p>
      {message && (
        <p role="status" className="text-center text-[11px] font-semibold text-destructive">
          {message}
        </p>
      )}
    </form>
  );
}

export function Header() {
  const [noticeOpen, setNoticeOpen] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header>
      {noticeOpen && (
        <div className="bg-teal-soft">
          <div className="relative mx-auto flex max-w-[1140px] items-start gap-5 px-5 py-[9px] pr-12">
            <BellRing className="mt-[3px] size-8 shrink-0 fill-navy-deep text-navy-deep" aria-hidden="true" />
            <p className="text-[15px] leading-[24px] font-light text-navy">
              {BANK_NAME} is closed at 12:00 p.m. on Thurs., Dec. 24, all day on Fri., Dec. 25 and Fri., Jan. 1, in
              observation of the Christmas and New Years' holidays. Happy Holidays!
            </p>
            <button
              type="button"
              onClick={() => setNoticeOpen(false)}
              aria-label="Close notice"
              className="absolute top-[8px] right-3 text-navy-deep hover:opacity-70"
            >
              <X className="size-5" strokeWidth={3} />
            </button>
          </div>
        </div>
      )}

      <div className="bg-background">
        <div className="mx-auto flex max-w-[1140px] flex-col items-stretch lg:h-[140px] lg:flex-row lg:items-center">
          <div className="flex items-center justify-between px-5 py-4 lg:py-0">
            <Logo />
            <button
              type="button"
              className="text-navy lg:hidden"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? <X className="size-7" /> : <Menu className="size-7" />}
            </button>
          </div>
          <nav aria-label="Utility" className="hidden flex-1 justify-end gap-[22px] pr-[85px] lg:flex">
            {utilityLinks.map(({ label, href, Icon }) => (
              <Link
                key={label}
                to={label === "Blog" ? "/blog" : "/"}
                hash={label === "Blog" ? "" : href.slice(1)}
                className="group flex w-[84px] flex-col items-center gap-[9px] text-[14px] font-medium text-charcoal"
              >
                <Icon className="size-6 text-brand-orange transition-transform group-hover:-translate-y-0.5" />
                <span className="group-hover:text-brand-orange">{label}</span>
              </Link>
            ))}
          </nav>
          <div className="lg:h-full lg:self-stretch [&>form]:h-full">
            <LoginBox />
          </div>
        </div>
      </div>

      <div className="bg-fdic-bar">
        <div className="mx-auto flex max-w-[1140px] items-center gap-2 px-5 py-[7px]">
          <span className="text-[19px] leading-none font-extrabold tracking-[-0.06em] text-navy-deep italic">FDIC</span>
          <span className="text-[10.5px] text-charcoal italic">
            FDIC-Insured - Backed by the full faith and credit of the U.S. Government
          </span>
        </div>
      </div>

      <nav aria-label="Main" className={`bg-charcoal ${menuOpen ? "block" : "hidden"} lg:block`}>
        <ul className="mx-auto flex max-w-[1140px] flex-col px-5 lg:h-[80px] lg:flex-row lg:items-center lg:justify-between">
          {mainNav.map((item) => (
            <li key={item.top}>
              <Link
                to="/"
                hash={item.href.slice(1)}
                onClick={() => setMenuOpen(false)}
                className="group block py-3 leading-[19px] lg:py-0"
              >
                <span className="block text-[15px] font-semibold tracking-wide text-primary-foreground uppercase">
                  {item.top}
                </span>
                <span className="block text-[14.5px] font-medium text-teal-soft group-hover:text-brand-orange-light">
                  {item.bottom} &gt;
                </span>
              </Link>
            </li>
          ))}
          <li className="flex gap-6 border-t border-primary-foreground/20 py-4 lg:hidden">
            {utilityLinks.map(({ label, href }) => (
              <Link key={label} to={label === "Blog" ? "/blog" : "/"} hash={label === "Blog" ? "" : href.slice(1)} onClick={() => setMenuOpen(false)} className="text-sm text-teal-soft">
                {label}
              </Link>
            ))}
          </li>
        </ul>
      </nav>
    </header>
  );
}
