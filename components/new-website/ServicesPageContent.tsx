import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import {
  acceptanceDesk,
  airLoading,
  charterLoading,
  vanRiders,
  warehouse,
} from "@/assets/images";

type Service = {
  n: string;
  title: string;
  body: string;
  img: StaticImageData;
  alt: string;
  ticks: string[];
  cta: { label: string; href: string; variant: "brand" | "navy" };
  rev: boolean;
};

const SERVICES: Service[] = [
  {
    n: "01",
    title: "Air freight",
    body: "Import, export and regional air cargo, airport-to-airport and door-to-door, through our airline partners.",
    img: airLoading,
    alt: "Cargoland team loading cargo onto an aircraft at MMIA",
    ticks: [
      "General, express, perishable and high-value cargo",
      "Consolidation and direct shipments",
      "Online booking with live rates",
    ],
    cta: {
      label: "Book air freight",
      href: "/book-shipment",
      variant: "brand",
    },
    rev: false,
  },
  {
    n: "02",
    title: "Customs clearing",
    body: "As a licensed Nigeria Customs agent at MMIA, we prepare your documents, manage duty assessment and inspection, and get your goods released.",
    img: acceptanceDesk,
    alt: "Cargo checked, weighed and documented at the Cargoland desk",
    ticks: [
      "Import and export documentation",
      "Duty assessment and payment support",
      "Inspection and release at the terminal",
    ],
    cta: {
      label: "Talk to our clearing desk",
      href: "/contact",
      variant: "navy",
    },
    rev: true,
  },
  {
    n: "03",
    title: "Warehousing and bonded storage",
    body: "Secure storage near the airport and ports. Bonded storage lets you pay duty as goods are released, in partial lots, or re-export without full import duty.",
    img: warehouse,
    alt: "Racking and loading bay at the Cargoland Akowonjo warehouse",
    ticks: [
      "Short and long-term storage",
      "Consolidation, pick-and-pack and distribution",
      "Staged clearance in partial lots",
    ],
    cta: { label: "Ask about space", href: "/contact", variant: "navy" },
    rev: false,
  },
  {
    n: "04",
    title: "Ocean and road freight",
    body: "FCL and LCL ocean freight to and from Lagos, and tracked road freight across Nigeria and West Africa, with last-mile delivery.",
    img: vanRiders,
    alt: "Cargoland delivery van and dispatch riders in Lagos",
    ticks: [],
    cta: { label: "Book a shipment", href: "/book-shipment", variant: "brand" },
    rev: true,
  },
  {
    n: "05",
    title: "Aircraft and vessel charters",
    body: "Full and part aircraft charters, and coastal and deep-sea vessel charters, for project, oil and gas, relief and time-critical cargo.",
    img: charterLoading,
    alt: "Pallets loaded onto a charter aircraft",
    ticks: [],
    cta: { label: "Request a charter", href: "/contact", variant: "navy" },
    rev: false,
  },
];

export default function ServicesPageContent() {
  return (
    <>
      {/* page-hero */}
      <section className="relative isolate overflow-hidden bg-dark-navy text-white">
        <div
          aria-hidden
          className="mesh-backdrop absolute inset-[-20%] -z-10"
        />

        <div className="container padding-x pb-[100px] pt-[110px]">
          <span className="pill mb-[26px]">
            <span className="pill-dot" />
            Services
          </span>

          <h1 className="mb-5 max-w-[900px] text-[clamp(38px,4.6vw,62px)] font-extrabold leading-[1.02] tracking-[-.028em]">
            Freight, customs and storage,{" "}
            <span className="grad">handled end to end.</span>
          </h1>

          <p className="max-w-[600px] text-[19px] leading-[1.65] text-white/[.76]">
            Choose a service below, or book online and we&apos;ll take it from
            there.
          </p>
        </div>
      </section>

      {/* services list */}
      <section className="max-[920px]:py-[88px] py-[120px]">
        <div className="container padding-x grid gap-16 md:gap-[110px]">
          {SERVICES.map((s) => (
            <Reveal key={s.n}>
              <div className="grid grid-cols-1 items-center gap-12 min-[921px]:grid-cols-2 min-[921px]:gap-20">
                <Image
                  src={s.img}
                  alt={s.alt}
                  width={1600}
                  height={1200}
                  className={`aspect-[4/3] w-full rounded-[24px] object-cover shadow-card ${
                    s.rev ? "min-[921px]:order-2" : ""
                  }`}
                  sizes="(max-width: 920px) 100vw, 50vw"
                />

                <div>
                  <span className="mb-2.5 block font-heading text-[15px] font-extrabold tracking-[.08em] text-primary-red">
                    {s.n}
                  </span>

                  <h2 className="display-h2 mb-4">{s.title}</h2>

                  <p className="text-[17px] text-gray-600">{s.body}</p>

                  {s.ticks.length > 0 && (
                    <ul className="m-0 mt-[22px] list-none p-0">
                      {s.ticks.map((t) => (
                        <li
                          key={t}
                          className="relative mb-3 pl-[34px] text-brand-black"
                        >
                          <span className="absolute left-0 top-[3px] grid size-5 place-items-center rounded-full bg-[#FFF0F0]">
                            <Check
                              className="size-3 text-[#E31E24]"
                              strokeWidth={3}
                            />
                          </span>
                          {t}
                        </li>
                      ))}
                    </ul>
                  )}

                  <Link
                    href={s.cta.href}
                    className={`btn ${
                      s.cta.variant === "brand" ? "btn-brand" : "btn-navy"
                    } mt-7`}
                  >
                    {s.cta.label} <ArrowRight />
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
