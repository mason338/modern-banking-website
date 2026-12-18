import { BANK_NAME } from "@/lib/brand";

function AppleBadge() {
  return (
    <a
      href="#"
      aria-label="Download on the App Store"
      className="inline-flex h-[44px] w-[150px] items-center gap-2 rounded-[7px] border border-primary-foreground/40 bg-foreground px-3 text-primary-foreground"
    >
      <svg viewBox="0 0 24 24" className="size-7" fill="currentColor" aria-hidden="true">
        <path d="M16.4 12.6c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.8-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9-1.7 0-3.3 1-4.2 2.6-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.3-.8 1.6 0 2 .8 3.4.8s2.3-1.3 3.1-2.5c1-1.4 1.4-2.8 1.4-2.9-.1 0-2.6-1-2.6-4.1ZM13.9 4.9c.7-.9 1.2-2 1-3.2-1 0-2.3.7-3 1.6-.7.8-1.3 2-1.1 3.1 1.2.1 2.3-.6 3.1-1.5Z" />
      </svg>
      <span className="flex flex-col leading-none whitespace-nowrap">
        <span className="text-[9px] tracking-wide">Download on the</span>
        <span className="text-[19px] font-medium tracking-tight">App Store</span>
      </span>
    </a>
  );
}

function GoogleBadge() {
  return (
    <a
      href="#"
      aria-label="Get it on Google Play"
      className="inline-flex h-[44px] w-[150px] items-center gap-2 rounded-[7px] border border-primary-foreground/40 bg-foreground px-3 text-primary-foreground"
    >
      <svg viewBox="0 0 24 24" className="size-7" aria-hidden="true">
        <path d="M3.6 2.2 13.4 12l-9.8 9.8c-.4-.2-.6-.6-.6-1.1V3.3c0-.5.2-.9.6-1.1Z" fill="#2196f3" />
        <path d="m16.7 8.7-3.3 3.3-9.8-9.8.3-.1c.4-.1.8 0 1.2.2l11.6 6.4Z" fill="#4caf50" />
        <path d="m16.7 15.3-11.6 6.4c-.4.2-.8.3-1.2.2l-.3-.1 9.8-9.8 3.3 3.3Z" fill="#f44336" />
        <path d="m20.4 13.4-3.7 2-3.3-3.4 3.3-3.3 3.7 2c.5.3.8.8.8 1.4s-.3 1-.8 1.3Z" fill="#ffc107" />
      </svg>
      <span className="flex flex-col leading-none whitespace-nowrap">
        <span className="text-[9px] tracking-wide uppercase">Get it on</span>
        <span className="text-[19px] font-medium tracking-tight">Google Play</span>
      </span>
    </a>
  );
}

const socials = [
  {
    label: "Facebook",
    path: "M14 8h3V4h-3c-2.8 0-4 1.8-4 4.3V10H7.5v4H10v8h4v-8h2.8l.5-4H14V8.6c0-.4.2-.6.6-.6Z",
  },
  {
    label: "LinkedIn",
    path: "M4.5 9h3.6v11H4.5V9Zm1.8-5.5a2 2 0 1 1 0 4.1 2 2 0 0 1 0-4.1ZM10 9h3.4v1.5c.5-.9 1.7-1.8 3.5-1.8 3.7 0 4.4 2.4 4.4 5.6V20h-3.6v-5c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V20H10V9Z",
  },
  {
    label: "Instagram",
    path: "M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3H8Zm4 3.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7Zm0 2a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3ZM17 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z",
  },
];

const quickLinks = [
  "Privacy Policy",
  "USA PATRIOT Act",
  "Accessibility Statement",
  "Consent Preferences",
  "Careers",
  "Sitemap",
];

function EqualHousing() {
  return (
    <svg viewBox="0 0 60 60" className="h-[58px] w-[58px] text-primary-foreground" aria-label="Equal Housing Lender">
      <path d="M30 4 4 18v6h4v18h44V24h4v-6L30 4Zm0 5.5L49 20H11l19-10.5ZM12 24h36v14H12V24Z" fill="currentColor" />
      <rect x="20" y="27" width="20" height="3" fill="currentColor" />
      <rect x="20" y="33" width="20" height="3" fill="currentColor" />
      <text x="30" y="50" textAnchor="middle" fontSize="6" fill="currentColor" fontWeight="700">EQUAL HOUSING</text>
      <text x="30" y="57" textAnchor="middle" fontSize="7" fill="currentColor" fontWeight="700">LENDER</text>
    </svg>
  );
}

export function Footer() {
  return (
    <footer id="contact" className="bg-charcoal text-primary-foreground">
      <div className="mx-auto grid max-w-[1140px] gap-10 px-5 pt-[42px] lg:grid-cols-[481px_344px_1fr] lg:gap-0">
        <div>
          <h2 className="text-[19px] font-semibold">Contact us</h2>
          <p className="mt-[10px] text-[17px] leading-[28px] font-light">NMLS ID: 446298</p>
          <p className="text-[17px] leading-[28px] font-light">Routing Number: 075903446</p>
          <div className="mt-[18px] flex items-center gap-[14px]">
            <a
              href="mailto:info@example.com"
              className="inline-flex h-[40px] items-center rounded-full bg-brand-orange px-[21px] text-[15px] font-medium text-navy-deep hover:bg-brand-orange-light"
            >
              Contact Us
            </a>
            {socials.map((s) => (
              <a
                key={s.label}
                href="#"
                aria-label={s.label}
                className="flex size-[40px] items-center justify-center rounded-full bg-brand-orange text-navy-deep hover:bg-brand-orange-light"
              >
                <svg viewBox="0 0 24 24" className="size-[22px]" fill="currentColor" aria-hidden="true">
                  <path d={s.path} />
                </svg>
              </a>
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-[19px] font-semibold">Download the app</h2>
          <div className="mt-[10px] flex flex-col gap-[14px]">
            <AppleBadge />
            <GoogleBadge />
          </div>
        </div>
        <div className="flex justify-between gap-6">
          <div>
            <h2 className="text-[19px] font-semibold">Quick Links</h2>
            <ul className="mt-[10px]">
              {quickLinks.map((l) => (
                <li key={l}>
                  <a href="#" className="text-[17px] leading-[28px] font-light underline hover:text-teal-soft">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-[66px] flex flex-col items-center gap-2">
            <EqualHousing />
            <div className="flex flex-col items-center leading-none">
              <span className="font-serif text-[12px] font-bold">Member</span>
              <span className="text-[26px] font-extrabold tracking-[-0.06em]">FDIC</span>
            </div>
          </div>
        </div>
      </div>
      <div className="mx-auto flex max-w-[1140px] flex-col gap-4 px-5 pt-[42px] pb-[24px] lg:flex-row lg:justify-between">
        <p className="max-w-[820px] text-[14px] leading-[22px] font-light">
          © Copyright 2026 {BANK_NAME}. All rights reserved.{" "}
          <a href="#" className="underline">
            Bank Websites
          </a>{" "}
          by BrownBoots Interactive, Inc. Any reference to {BANK_NAME} shall refer to certain branches of Bank of Sun
          Prairie, which will operate under the tradename {BANK_NAME}.
        </p>
        <a href="#" className="text-[14px] leading-[22px] font-light underline">
          Bank of Sun Prairie BBB Business Review
        </a>
      </div>
    </footer>
  );
}
