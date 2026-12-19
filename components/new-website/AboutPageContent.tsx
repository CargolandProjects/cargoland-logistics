import Image from "next/image";
import { Check, Clock, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { frontDesk } from "@/assets/images";

const VALUES = [
  {
    Icon: ShieldCheck,
    title: "Safety and compliance",
    body: "Every shipment handled to NCAA and Customs requirements.",
  },
  {
    Icon: Clock,
    title: "Reliability",
    body: "We deliver what we promise, on time.",
  },
  {
    Icon: Check,
    title: "Integrity",
    body: "Transparent pricing, accurate documents, prompt settlement.",
  },
] as const;

export default function AboutPageContent() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-dark-navy text-white">
        <div
          aria-hidden
          className="mesh-backdrop absolute inset-[-20%] -z-10"
        />

        <div className="container padding-x pb-[100px] pt-[110px]">
          <span className="pill mb-[26px]">
            <span className="pill-dot" />
            About Cargoland
          </span>

          <h1 className="mb-5 max-w-[900px] text-[clamp(38px,4.6vw,62px)] font-extrabold leading-[1.02] tracking-[-.028em]">
            Connecting West Africa{" "}
            <span className="grad">to the world since 2014.</span>
          </h1>
        </div>
      </section>

      {/* story + photo */}
      <section className="max-[920px]:py-[88px] py-[120px]">
        <div className="container padding-x grid grid-cols-1 items-center gap-12 min-[921px]:grid-cols-2 min-[921px]:gap-20">
          <Reveal>
            <p className="mb-[18px] text-[21px] leading-[1.55] text-brand-black">
              Cargoland Logistics is the freight and logistics division of
              Cargoland Group, a Lagos-headquartered African logistics and trade
              group. We move cargo by air, sea and road for airlines, shippers,
              manufacturers, importers, exporters and traders.
            </p>
            <p className="text-base text-gray-600">
              From our office in the cargo terminal at Murtala Muhammed
              International Airport, we serve the West African coast through our
              own teams, appointed agents, and airline and shipping-line
              partners.
            </p>

            <div className="mt-9 grid grid-cols-1 gap-5 min-[601px]:grid-cols-2">
              <div className="rounded-[18px] bg-background-screen p-[26px]">
                <span className="eyebrow">Our vision</span>
                <p className="text-[15.5px] text-gray-600">
                  To be the freight infrastructure of Africa: the network every
                  African business relies on to move goods across borders and
                  around the world.
                </p>
              </div>
              <div className="rounded-[18px] bg-background-screen p-[26px]">
                <span className="eyebrow">Our mission</span>
                <p className="text-[15.5px] text-gray-600">
                  To make shipping to, from and across West Africa simple, fast,
                  transparent and reliable, through trusted partners and digital
                  booking.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <Image
              src={frontDesk}
              alt="A customer handing a parcel to the Cargoland front desk"
              width={1600}
              height={1200}
              className="aspect-[4/3] w-full rounded-[24px] object-cover shadow-card"
              style={{ objectPosition: "45% 50%" }}
              sizes="(max-width: 920px) 100vw, 50vw"
            />
          </Reveal>
        </div>
      </section>

      {/* leadership */}
      <section className="bg-background-screen max-[920px]:py-[88px] py-[120px]">
        <div className="container padding-x">
          <Reveal className="sec-head">
            <span className="eyebrow">Leadership</span>
            <h2 className="display-h2">Led by our founder.</h2>
          </Reveal>

          <Reveal className="flex max-w-[560px] items-center gap-6 rounded-[24px] border border-border bg-white px-8 py-7 shadow-card">
            <div className="grid size-[72px] shrink-0 place-items-center rounded-full bg-secondary font-heading text-2xl font-extrabold tracking-[.02em] text-white">
              SO
            </div>
            <div>
              <h4 className="mb-1 font-sans text-[17px] font-bold">
                Shadrach Ohai
              </h4>
              <p className="text-[15px] text-gray-600">
                Founder and Managing Director / CEO, Cargoland Group
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* values */}
      <section className="max-[920px]:py-[88px] py-[120px]">
        <div className="container padding-x">
          <Reveal className="sec-head">
            <span className="eyebrow">Our values</span>
            <h2 className="display-h2">How we work.</h2>
          </Reveal>

          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-[18px] border border-border bg-border min-[601px]:grid-cols-2 min-[921px]:grid-cols-3">
            {VALUES.map(({ Icon, title, body }, i) => (
              <Reveal
                key={title}
                delay={i * 0.08}
                className="bg-white px-[34px] py-[38px] transition-colors duration-300 hover:bg-[#FCFCFF]"
              >
                <Icon className="mb-5 size-7 text-primary-red" />
                <h3 className="font-sans text-xl font-bold leading-[1.3] tracking-[-.01em]">
                  {title}
                </h3>
                <p className="mt-2 text-[15.5px] text-gray-600">{body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
