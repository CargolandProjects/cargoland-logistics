import Link from "next/link";
import {
  ArrowRight,
  FileText,
  Package,
  Plane,
  Ship,
  Sparkles,
  Truck,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";

const TILES = [
  {
    Icon: FileText,
    title: "Customs clearing",
    body: "Licensed customs agent at MMIA. Documents, duty assessment, inspection and release, by our own team.",
    href: "/contact",
    cta: "Talk to our clearing desk",
  },
  {
    Icon: Ship,
    title: "Ocean freight",
    body: "FCL and LCL to and from Lagos, with coastal and feeder links along the West African coast.",
    href: "/book-shipment",
    cta: "Book ocean freight",
  },
  {
    Icon: Truck,
    title: "Road freight and delivery",
    body: "Tracked trucks and vans across Nigeria and into neighbouring countries, with last-mile delivery in Lagos.",
    href: "/book-shipment",
    cta: "Book road freight",
  },
  {
    Icon: Package,
    title: "Warehousing",
    body: "Secure storage near the airport and ports, with bonded storage so duty is paid as goods are released.",
    href: "/services",
    cta: "See warehousing",
  },
] as const;

export function Services() {
  return (
    <section className="padding-y">
      <div className="container padding-x">
        <Reveal className="sec-head">
          <span className="eyebrow">What we do</span>
          <h2 className="display-h2 mb-4">
            Six specialist services.
            <br />
            One accountable partner.
          </h2>
          <p className="text-lg text-gray-600">
            From a single parcel to a full aircraft, we handle the booking, the
            paperwork and the customs, and keep you updated at every step.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-4">
          {/* Big dark tile — span 2×2 */}
          <Reveal className="lg:col-span-2 lg:row-span-2">
            <article className="relative flex h-full flex-col overflow-hidden rounded-card bg-gradient-to-br from-navy to-dark-navy p-10 text-white">
              <div
                aria-hidden
                className="pointer-events-none absolute -bottom-20 -right-20 size-80 rounded-full bg-[radial-gradient(rgba(227,30,36,.5),transparent_70%)]"
              />

              <div className="mb-5 grid size-13 place-items-center rounded-[14px] bg-white/10">
                <Plane className="size-6" />
              </div>
              <h3 className="mb-2 font-heading text-3xl font-bold tracking-[-.02em]">
                Air freight
              </h3>
              <p className="max-w-[420px] text-[17px] text-white/70">
                Import, export and regional air cargo, airport-to-airport or
                door-to-door. General, express, perishable and high-value cargo
                through our airline partners.
              </p>

              <Link
                href="/book-shipment"
                className="relative mt-auto inline-flex items-center gap-2 pt-5 text-[15px] font-semibold text-[#FF9EA1]"
              >
                Book air freight <ArrowRight className="size-4" />
              </Link>

              {/* Decorative flying plane — pure SMIL, no client boundary */}
              {/* Decorative flying plane — Material `flight` icon, pre-rotated to point +X
    so rotate="auto" aligns the nose with the path tangent */}
              <svg
                className="max-md:hidden pointer-events-none absolute bottom-24 left-7 right-7 h-48 opacity-90"
                viewBox="0 0 500 200"
                preserveAspectRatio="xMidYMid meet"
                aria-hidden
              >
                <path
                  id="artpath"
                  d="M20 180 Q 250 -40 480 120"
                  fill="none"
                  stroke="rgba(255,255,255,.28)"
                  strokeWidth="1.4"
                  strokeDasharray="3 8"
                />
                <circle cx="20" cy="180" r="5" fill="#fff" />
                <text
                  x="34"
                  y="190"
                  fill="rgba(255,255,255,.7)"
                  fontSize="13"
                  fontFamily="var(--font-heading)"
                  fontWeight="700"
                  letterSpacing="1.5"
                >
                  LOS
                </text>
                <circle cx="480" cy="120" r="5" fill="#FF6B6F" />

                <g fill="#fff">
                  {/*
      Transform order is right-to-left:

        1. translate(-11.5, -12)  — Material flight's bounding box centre
                                    (2→21 = 11.5, 2→22 = 12) moved to (0, 0)
        2. rotate(90)             — 90° CW. Icon's nose was up (0, -10);
                                    after rotation it's at (10, 0) → +X
        3. scale(1.5)             — 1.5× around origin. Plane ≈ 30×28.5 units
                                    (matches original <use width="28">)

      animateMotion on the outer <g> then adds translate(pathPoint) +
      rotate(tangent) around (0, 0), which is the plane's own centre.
    */}
                  <g transform="scale(1.5) rotate(90) translate(-11.5, -12)">
                    <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
                  </g>

                  <animateMotion
                    dur="7s"
                    repeatCount="indefinite"
                    rotate="auto"
                  >
                    <mpath href="#artpath" />
                  </animateMotion>
                </g>
              </svg>
            </article>
          </Reveal>

          {TILES.map((t, i) => (
            <Reveal key={t.title} delay={0.08 * (i + 1)}>
              <article className="flex h-full flex-col rounded-card border border-border bg-white p-7 transition-all hover:-translate-y-1 hover:border-transparent hover:shadow-card">
                <div className="mb-5 grid size-13 place-items-center rounded-[14px] bg-primary-light text-primary-red">
                  <t.Icon className="size-6" />
                </div>
                <h3 className="mb-2 text-xl font-bold tracking-[-.01em]">
                  {t.title}
                </h3>
                <p className="text-[15.5px] text-gray-600">{t.body}</p>
                <Link
                  href={t.href}
                  className="mt-auto inline-flex items-center gap-2 pt-5 text-[15px] font-semibold text-primary-red"
                >
                  {t.cta} <ArrowRight className="size-4" />
                </Link>
              </article>
            </Reveal>
          ))}

          <Reveal className="lg:col-span-4">
            <article className="flex flex-col items-start gap-5 rounded-card bg-gradient-to-br from-primary-red to-primary-dark p-9 text-white md:flex-row md:items-center">
              <div className="grid size-13 shrink-0 place-items-center rounded-[14px] bg-white/15">
                <Sparkles className="size-6" />
              </div>
              <div className="flex-1">
                <h3 className="mb-1 text-xl font-bold tracking-[-.01em]">
                  Aircraft and vessel charters
                </h3>
                <p className="text-[15.5px] text-white/85">
                  Full and part charters for project, oil and gas, relief and
                  time-critical cargo that can&rsquo;t wait.
                </p>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2.5 rounded-ctl bg-white px-5 py-3 text-[15px] font-semibold text-primary-red"
              >
                Request a charter <ArrowRight className="size-4" />
              </Link>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
