import Image from "next/image";
import Link from "next/link";
import { cargolandLogo } from "@/assets/images";

const COLUMNS = [
  {
    title: "Services",
    links: [
      { href: "/services", label: "Air freight" },
      { href: "/services", label: "Customs clearing" },
      { href: "/services", label: "Ocean and road freight" },
      { href: "/services", label: "Warehousing" },
      { href: "/services", label: "Charters" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/licences", label: "Licences" },
      { href: "/airlines", label: "For airlines" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Online",
    links: [
      { href: "/book-shipment", label: "Book a shipment" },
      { href: "/estimate", label: "Get a quote" },
      { href: "/pricing", label: "Live prices" },
      { href: "/track-shipment", label: "Track" },
      { href: "/login", label: "Log in" },
    ],
  },
] as const;

const SOCIALS = [
  { short: "in", label: "LinkedIn" },
  { short: "ig", label: "Instagram" },
  { short: "f", label: "Facebook" },
  { short: "x", label: "X" },
] as const;

// `.footer a { font-size: 15px }` overrides the parent's 13.5px on legal links too.
// Reused class avoids repeating the transition/hover/block trio.
const FOOTER_LINK =
  "mb-[11px] block text-[15px] transition-colors duration-200 hover:text-white";

export function WebsiteFooter() {
  return (
    <footer className="bg-dark-navy pt-20 text-white/[.62]">
      <div className="container padding-x grid grid-cols-1 gap-12 pb-14 min-[601px]:grid-cols-2 min-[921px]:grid-cols-[1.6fr_1fr_1fr_1fr]">
        <div>
          <Link
            href="/"
            className="mb-5 inline-flex items-center rounded-ctl bg-white px-3.5 py-2"
            aria-label="Cargoland Logistics home"
          >
            <Image
              src={cargolandLogo}
              alt="Cargoland Logistics"
              width={190}
              height={38}
              className="h-10 w-auto"
            />
          </Link>

          <p className="max-w-[360px] text-[15px]">
            NCAA-certified cargo agent and licensed Nigeria Customs agent at
            Murtala Muhammed International Airport, Lagos.
          </p>

          <div className="mt-[22px] flex gap-2.5">
            {SOCIALS.map((s) => (
              <a
                key={s.short}
                href="#"
                aria-label={s.label}
                className="grid size-10 place-items-center rounded-ctl border border-white/10 bg-white/[.07] text-sm font-bold text-white transition-colors duration-200 hover:border-primary-red hover:bg-primary-red"
              >
                {s.short}
              </a>
            ))}
          </div>
        </div>

        {COLUMNS.map((col) => (
          <div key={col.title}>
            <h4 className="mb-[18px] text-sm font-semibold uppercase tracking-[.08em] text-white">
              {col.title}
            </h4>
            {col.links.map((l) => (
              <Link key={l.label} href={l.href} className={FOOTER_LINK}>
                {l.label}
              </Link>
            ))}
          </div>
        ))}
      </div>

      <div className="container padding-x flex flex-wrap justify-between gap-5 border-t border-white/[.08] py-6 text-[13.5px]">
        <span>
          © 2026 Cargoland Integrated Services Nigeria Limited, RC 1217138.
          Trading as Cargoland Logistics.
        </span>
        <span>
          <Link
            href="/terms-conditions"
            className="text-[15px] transition-colors duration-200 hover:text-white"
          >
            Terms and Conditions
          </Link>
          {" · "}
          <Link
            href="/privacy-policy"
            className="text-[15px] transition-colors duration-200 hover:text-white"
          >
            Privacy Policy
          </Link>
        </span>
      </div>
    </footer>
  );
}
