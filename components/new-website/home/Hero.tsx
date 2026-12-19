import Link from "next/link";
import { ArrowRight, Check, ShieldCheck } from "lucide-react";
import { HeroRoutes } from "./HeroRoutes";
import { ToolCard } from "./ToolCard";

const MARQUEE = [
  ["NCAA", "Certified cargo agent"],
  ["NCAA", "Registered agent of foreign airlines"],
  ["Nigeria Customs", "Licensed customs agent"],
  ["LCCI", "Chamber of Commerce member"],
  ["CAC", "Registered since 2014, RC 1217138"],
];

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-dark-navy text-white">
      <div aria-hidden className="mesh-backdrop absolute inset-[-20%] -z-20" />
      <div aria-hidden className="grid-lines absolute inset-0 -z-10" />
      <HeroRoutes />

      <div className="mx-auto grid max-w-[1240px] grid-cols-1 items-center padding-x gap-12 md:pb-18.25 pt-8 sm:pt-16 md:pt-24 lg:grid-cols-[1.12fr_.88fr]">
        <div>
          <span className="pill mb-6">
            <span className="pill-dot" />
            NCAA-certified cargo agent · Licensed Nigeria Customs agent
          </span>

          <h1 className="display-h1  mb-6">
            Your licensed cargo partner at{" "}
            <span className="display-h1 bg-[linear-gradient(100deg,#fff_0%,#FFC2C4_35%,#FF4D3D_75%)] bg-clip-text text-transparent">
              Lagos Airport.
            </span>
          </h1>

          <p className="max-w-[600px] text-[19px] leading-[1.65] text-white/75">
            Air freight, customs clearing, ocean and road freight, run from our
            office inside the SAHCO cargo terminal at Murtala Muhammed
            International Airport. Book, track and pay online.
          </p>

          <div className="my-9 flex flex-wrap gap-3.5">
            <Link
              href="/book-shipment"
              className="btn btn-brand btn-glow btn-lg max-sm:w-full"
            >
              Book a shipment <ArrowRight />
            </Link>
            <Link href="/estimate" className="btn btn-glass btn-lg max-sm:w-full">
              Get a live quote
            </Link>
          </div>

          <div className="flex flex-wrap gap-6 text-sm text-white/70">
            {[
              "Online booking 24/7",
              "Live tracking",
              "Clear per-kilo rates",
            ].map((t) => (
              <span key={t} className="inline-flex items-center gap-2">
                <Check className="size-4 stroke-[2.4] text-[#35D07F]" />
                {t}
              </span>
            ))}
          </div>
        </div>

        <ToolCard />
      </div>

      <div className="marquee" aria-label="Licences and memberships">
        <div className="marquee-track">
          {[...MARQUEE, ...MARQUEE].map(([bold, rest], i) => (
            <span
              key={i}
              className="inline-flex items-center gap-2.5 whitespace-nowrap text-[14.5px] text-white/70"
              aria-hidden={i >= MARQUEE.length}
            >
              <ShieldCheck className="size-[18px] text-primary-red-bright" />
              <span>
                <b className="font-bold text-white">{bold}</b> {rest}
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
