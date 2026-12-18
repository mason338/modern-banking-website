import { BadgeDollarSign, Banknote, Coins, MapPin, Wallet } from "lucide-react";
import heroImg from "@/assets/hero-countryside.jpg";
import { MoneyBag } from "./icons";

const business = [
  { label: "Business Cash Management", Icon: Banknote },
  { label: "Business Online & Mobile Banking", Icon: Coins },
  { label: "Business Loans & Leases", Icon: MoneyBag },
];
const personal = [
  { label: "Personal Checking Accounts", Icon: BadgeDollarSign },
  { label: "Debit Cards", Icon: MapPin },
  { label: "Rewards Accounts", Icon: Wallet },
];

/* Ellipse geometry shared by the photo mask and the decorative arcs (in % of the panel). */
const ellipse = (inset: string) => ({
  left: inset,
  top: "-90%",
  width: `calc(220% - ${inset} * 2)`,
  height: "240%",
});

export function Hero() {
  return (
    <section aria-labelledby="hero-title">
      <div className="relative overflow-hidden bg-linear-to-r from-teal-soft to-teal-mist lg:h-[450px]">
        <div className="relative z-10 mx-auto max-w-[1140px] px-5 py-14 lg:py-0">
          <div className="max-w-[400px] lg:pt-[100px]">
            <h1 id="hero-title" className="text-[31px] leading-[37px] font-semibold text-navy">
              Moving Communities Forward
            </h1>
            <p className="mt-[19px] text-[17px] leading-[28px] font-light text-charcoal/85">
              We're here for your family, your business and your community! Come see us in Birnamwood, Wittenberg,
              Hatley or Antigo today.
            </p>
            <a
              href="#contact"
              className="mt-[17px] inline-flex h-[50px] w-[200px] items-center justify-center rounded-full bg-fdic-bar text-[19px] font-medium text-navy transition-colors hover:bg-background"
            >
              Learn More
            </a>
          </div>
        </div>

        <div className="relative h-[300px] lg:absolute lg:inset-y-0 lg:right-0 lg:left-[48%] lg:h-auto">
          <img
            src={heroImg}
            alt="Aerial view of rolling Wisconsin farmland at sunset"
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover lg:[clip-path:ellipse(110%_120%_at_110%_30%)]"
          />
          <div className="pointer-events-none absolute inset-0 hidden lg:block">
            <div className="absolute rounded-[50%] border-[3px] border-brand-orange" style={ellipse("-1.2%")} />
            <div className="absolute rounded-[50%] border-[4px] border-background" style={ellipse("4.2%")} />
            <div className="absolute rounded-[50%] border-[3px] border-leaf" style={{ ...ellipse("10%"), top: "-78%" }} />
          </div>
        </div>
      </div>

      <div className="bg-[linear-gradient(to_right,var(--navy-deep)_51.3%,var(--charcoal)_51.3%)] max-lg:bg-navy-deep">
        <div className="mx-auto grid max-w-[1140px] grid-cols-1 lg:grid-cols-2">
          <ul id="business" className="grid grid-cols-3 gap-2 px-5 pt-6 pb-4 lg:pr-0">
            {business.map(({ label, Icon }) => (
              <li key={label}>
                <a href="#business-loans" className="group block text-primary-foreground">
                  <Icon className="size-7 text-primary-foreground" />
                  <span className="mt-[10px] block max-w-[140px] text-[14.5px] leading-[18px] font-light group-hover:text-teal-soft">
                    {label}
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <ul id="personal" className="grid grid-cols-3 gap-2 px-5 pt-6 pb-4 max-lg:bg-charcoal lg:pl-[50px]">
            {personal.map(({ label, Icon }) => (
              <li key={label}>
                <a href="#online-banking" className="group block text-primary-foreground">
                  <Icon className="size-7 text-primary-foreground" />
                  <span className="mt-[10px] block max-w-[140px] text-[14.5px] leading-[18px] font-light group-hover:text-teal-soft">
                    {label}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
