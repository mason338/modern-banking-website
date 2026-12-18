import { Coins, HandCoins, HandHeart, Landmark, UserRound, Wallet } from "lucide-react";
import { Link } from "@tanstack/react-router";
import farmerImg from "@/assets/farmer-grain-sack.jpg";
import coupleImg from "@/assets/couple-tablet.jpg";
import scamsImg from "@/assets/news-scams.jpg";
import expensesImg from "@/assets/news-expenses.jpg";

const orangeBtn =
  "inline-flex h-[50px] items-center justify-center rounded-full bg-brand-orange px-8 text-[18px] font-medium text-navy-deep transition-colors hover:bg-brand-orange-light";

export function BusinessLoans() {
  return (
    <section id="business-loans" className="relative overflow-hidden bg-background">
      <svg
        className="pointer-events-none absolute inset-x-0 top-0 h-[160px] w-full"
        viewBox="0 0 1900 160"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0 20 C500 160 1300 160 1900 -20" fill="none" stroke="var(--teal-mist)" strokeWidth="4" />
        <path d="M0 60 C600 150 1300 120 1900 0" fill="none" stroke="var(--teal-mist)" strokeWidth="2" opacity="0.7" />
      </svg>
      <div className="relative mx-auto grid max-w-[1140px] items-end gap-8 px-5 pt-10 lg:h-[440px] lg:grid-cols-[655px_1fr] lg:pt-0">
        <div className="order-2 flex justify-center self-end lg:order-1 lg:justify-start">
          <img
            src={farmerImg}
            alt="Smiling young farmer carrying a sack of grain on his shoulder"
            loading="lazy"
            className="h-[300px] w-auto object-contain object-bottom mix-blend-multiply lg:h-[400px]"
          />
        </div>
        <div className="order-1 self-center lg:order-2 lg:pb-6">
          <h2 className="text-[31px] leading-[52px] font-semibold text-navy max-lg:leading-[38px]">
            Making an investment in your business
          </h2>
          <p className="mt-[10px] text-[17px] leading-[28px] font-light text-navy">
            Our agricultural and commercial real estate loans, C&amp;I loans, and SBA loans are just the beginning of
            our robust business lending options.
          </p>
          <a href="#contact" className={`${orangeBtn} mt-[18px] w-[202px]`}>
            Business Loans
          </a>
        </div>
      </div>
    </section>
  );
}

export function OnlineBanking() {
  return (
    <section
      id="online-banking"
      className="relative overflow-hidden bg-[radial-gradient(ellipse_at_45%_35%,var(--brand-orange-light)_0%,var(--brand-orange)_55%)]"
    >
      <div className="relative mx-auto grid max-w-[1140px] items-center gap-10 px-5 py-14 lg:h-[416px] lg:grid-cols-[600px_1fr] lg:py-0">
        <div>
          <h2 className="text-[31px] leading-[37px] font-semibold text-navy">
            Bank 24/7 from anywhere with secure online banking
          </h2>
          <p className="mt-[22px] text-[17px] leading-[28px] font-light text-navy">
            Enjoy streamlined, efficient service from the convenience of your laptop, desktop, smartphone or tablet. It
            makes checking balances, transferring funds and even paying bills simple* — saving you time and trips to the
            bank.
          </p>
          <a
            href="#"
            className="mt-[16px] inline-flex h-[50px] w-[205px] items-center justify-center rounded-full bg-teal-soft text-[18px] font-medium text-navy-deep transition-colors hover:bg-background"
          >
            Online Banking
          </a>
          <p className="mt-[22px] text-[12.5px] font-light text-navy">
            Per your data provider, SMS message and data fees may apply.
          </p>
        </div>
        <div className="relative mx-auto h-[340px] w-[340px] lg:absolute lg:top-1/2 lg:right-[-150px] lg:h-[560px] lg:w-[560px] lg:-translate-y-[45%]">
          <div className="absolute inset-[-26px] rounded-full border-[3px] border-teal-soft" />
          <div className="absolute inset-[-14px] translate-x-[22px] rounded-full border-[3px] border-background" />
          <div className="absolute inset-[-6px] -translate-x-[10px] rounded-full border-[3px] border-teal-dark" />
          <img
            src={coupleImg}
            alt="Two farmers reviewing their accounts on a tablet in a wheat field"
            loading="lazy"
            className="absolute inset-0 h-full w-full rounded-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}

const topics = [
  { label: "Investing in Your Future", Icon: HandCoins },
  { label: "Small Business Essentials", Icon: UserRound },
  { label: "Financial Foundations", Icon: Landmark },
  { label: "Building Financial Capability", Icon: HandHeart },
  { label: "Preparing for Retirement", Icon: Wallet },
  { label: "Growing Your Small Business", Icon: Coins },
];

const posts = [
  {
    category: "Security News",
    title: "The New Face of Scams in the AI Era (and How to Avoid Them)",
    img: scamsImg,
    alt: "Man reading on a tablet at his kitchen table",
  },
  {
    category: "Business Banking News, Financial Tips",
    title: "How to Find and Fix the Small Expenses Draining Your Savings",
    img: expensesImg,
    alt: "Couple reviewing receipts and bills together",
  },
];

export function EducationAndNews() {
  return (
    <section className="relative overflow-hidden bg-background">
      <div
        className="pointer-events-none absolute top-[225px] left-[calc(50%-920px)] hidden h-[740px] w-[740px] rounded-full border-[14px] border-teal-mist/60 lg:block"
        aria-hidden="true"
      />
      <div className="relative mx-auto grid max-w-[1140px] gap-14 px-5 pt-[62px] pb-[60px] lg:grid-cols-[585px_1fr] lg:gap-0">
        <div id="education">
          <h2 className="text-[31px] leading-[40px] font-semibold text-navy">Financial fitness center</h2>
          <p className="mt-[15px] max-w-[400px] text-[17px] leading-[28px] font-light text-navy">
            Our interactive financial education program is designed to provide you with the tools you need to make
            informed decisions when it comes to your finances and your future.
          </p>
          <ul className="mt-[26px] grid max-w-[400px] grid-cols-2 gap-x-[38px] gap-y-[26px]">
            {topics.map(({ label, Icon }) => (
              <li key={label}>
                <a href="#" className="group block">
                  <Icon className="size-[26px] text-brand-orange" />
                  <span className="mt-[10px] block max-w-[170px] text-[17px] leading-[24px] font-light text-navy group-hover:text-brand-orange">
                    {label}
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <a href="#" className={`${orangeBtn} mt-[42px] w-[246px]`}>
            Financial Education
          </a>
        </div>

        <div id="news">
          <h2 className="text-[31px] leading-[40px] font-semibold text-navy">Get the latest news</h2>
          <ul className="mt-[22px] max-w-[500px]">
            {posts.map((p) => (
              <li key={p.title} className="border-b border-border py-[30px] first:pt-0">
                <a href="#" className="group grid grid-cols-[minmax(0,228px)_minmax(0,1fr)] gap-[30px]">
                  <img src={p.img} alt={p.alt} loading="lazy" className="aspect-[228/143] w-full object-cover" />
                  <div className="pt-[14px]">
                    <p className="text-[16.5px] leading-[22px] font-normal text-navy">{p.category}</p>
                    <h3 className="mt-[16px] text-[19px] leading-[28px] font-medium text-navy group-hover:text-brand-orange">
                      {p.title}
                    </h3>
                  </div>
                </a>
              </li>
            ))}
          </ul>
          <Link to="/blog" className={`${orangeBtn} mt-[30px] w-[200px]`}>
            All Posts
          </Link>
        </div>
      </div>
    </section>
  );
}
