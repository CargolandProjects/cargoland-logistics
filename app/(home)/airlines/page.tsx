import Link from "next/link";
import {
  ArrowRight,
  Banknote,
  Globe,
  LayoutGrid,
  MapPin,
  Package,
  ShieldCheck,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";

const FEATURES = [
  {
    Icon: LayoutGrid,
    title: "Cargo GSA and GSSA",
    body: "Full cargo sales and handling representation in Nigeria and West Africa: space selling, rates and booking control.",
  },
  {
    Icon: Globe,
    title: "Digital sales channel",
    body: "Your capacity sold online, 24/7, through the cargoland.africa booking engine, with real-time booking visibility.",
  },
  {
    Icon: MapPin,
    title: "Terminal coordination",
    body: "Acceptance, documentation, customs support and liaison with the handling agent at MMIA.",
  },
  {
    Icon: Package,
    title: "Block space and charters",
    body: "Block space agreements and ad hoc charter sales for project, seasonal and event cargo.",
  },
  {
    Icon: ShieldCheck,
    title: "Regulatory support",
    body: "Help with NCAA and Customs requirements for carriers starting or growing cargo in Nigeria.",
  },
  {
    Icon: Banknote,
    title: "Fast settlement",
    body: "Transparent sales reports and settlement within 48 hours.",
  },
] as const;

export default function AirlinesPage() {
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
            For airlines and partners
          </span>

          <h1 className="mb-5 lg:max-w-[900px] font-heading text-[clamp(38px,4.6vw,62px)] font-extrabold leading-[1.02] tracking-[-.028em]">
            Your cargo sales partner <span className="grad">in Nigeria.</span>
          </h1>

          <p className="max-w-[600px] text-[19px] leading-[1.65] text-white/[.76]">
            NCAA-registered agent of foreign airlines (certificate
            NCAA/ATR/AS/AFA.188), based in the SAHCO cargo terminal at Murtala
            Muhammed International Airport, Lagos.
          </p>

          <Link
            href="/contact"
            className="btn btn-brand btn-glow btn-lg mt-[34px]"
          >
            Talk to our airline desk <ArrowRight />
          </Link>
        </div>
      </section>

      {/* features + cta box */}
      <section className="max-[920px]:py-[88px] py-[120px]">
        <div className="container padding-x">
          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-[18px] border border-border bg-border min-[601px]:grid-cols-2 min-[921px]:grid-cols-3">
            {FEATURES.map(({ Icon, title, body }, i) => (
              <Reveal
                key={title}
                delay={i * 0.08}
                className="bg-white px-[34px] py-[38px] transition-colors duration-300 hover:bg-[#FCFCFF]"
              >
                <Icon className="mb-5 size-7 text-primary-red" />
                <h3 className="text-xl font-bold leading-[1.3] tracking-[-.01em]">
                  {title}
                </h3>
                <p className="mt-2 text-[15.5px] text-gray-600">{body}</p>
              </Reveal>
            ))}
          </div>

          <Reveal className="relative mt-14 flex flex-col items-start gap-8 overflow-hidden rounded-[24px] bg-[linear-gradient(120deg,var(--primary-red)_0%,#9E1015_100%)] px-12 py-11 text-white min-[921px]:flex-row min-[921px]:items-center min-[921px]:justify-between max-[600px]:px-[26px] max-[600px]:py-8">
            <span
              aria-hidden
              className="pointer-events-none absolute -right-[100px] -top-[100px] size-80 rounded-full bg-white/[.08]"
            />

            <div className="relative">
              <h3 className="font-heading text-[28px] font-bold tracking-[-.02em]">
                Start with a 30-minute call.
              </h3>
              <p className="mt-1.5 text-base text-white/[.85]">
                We&apos;ll agree the model that fits your network: full GSA,
                GSSA, block space or charter sales.
              </p>
            </div>

            <Link
              href="/contact"
              className="btn btn-white btn-lg relative z-[1]"
            >
              Request a call <ArrowRight />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
