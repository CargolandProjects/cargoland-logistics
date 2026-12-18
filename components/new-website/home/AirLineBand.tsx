import Link from "next/link";
import { ArrowRight, Banknote, Globe, LayoutGrid } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const CARDS = [
  {
    Icon: LayoutGrid,
    title: "Cargo GSA and GSSA",
    body: "Space selling, rates and booking control",
  },
  {
    Icon: Globe,
    title: "Digital sales channel",
    body: "Your capacity on sale online, 24/7",
  },
  {
    Icon: Banknote,
    title: "Settlement in 48 hours",
    body: "Transparent sales reports",
  },
] as const;

export function AirlineBand() {
  return (
    <section className="relative isolate overflow-hidden bg-dark-navy py-[120px] text-white">
      <div aria-hidden className="mesh-backdrop mesh-backdrop-soft absolute inset-[-20%] -z-10" />

      <div className="container padding-x grid grid-cols-1 items-center gap-12 min-[921px]:grid-cols-[1.1fr_.9fr] min-[921px]:gap-16">
        <Reveal>
          <span className="eyebrow eyebrow-light">For airlines and partners</span>
          <h2 className="display-h2">Your cargo sales partner in Nigeria.</h2>
          <p className="mb-[34px] mt-[18px] max-w-[560px] text-lg text-white/[.75]">
            NCAA-registered agent of foreign airlines, based in the Lagos cargo terminal. We sell
            your capacity online and offline, handle documentation and customs, and settle fast.
          </p>
          <Link href="/airlines" className="btn btn-brand btn-glow btn-lg">
            Partner with us <ArrowRight />
          </Link>
        </Reveal>

        <Reveal delay={0.1} className="grid gap-4">
          {CARDS.map(({ Icon, title, body }) => (
            <div
              key={title}
              className="grid grid-cols-[auto_1fr] grid-rows-[auto_auto] items-center gap-x-[18px] rounded-2xl border border-white/[.12] bg-white/[.06] px-6 py-[22px] backdrop-blur-[12px] transition-[transform,background] duration-300 hover:-translate-x-1.5 hover:bg-white/[.10]"
            >
              <Icon className="row-span-2 size-12 rounded-ctl bg-[rgba(227,30,36,.18)] p-[11px] text-[#FF9EA1]" />
              <b className="text-[17px]">{title}</b>
              <span className="text-sm text-white/[.65]">{body}</span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}