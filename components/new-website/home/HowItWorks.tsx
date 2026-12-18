import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { counterBooking, counterTracking } from "@/assets/images";

const STEPS = [
  {
    n: "01",
    h: "Quote",
    p: "Enter origin, destination and weight for a live rate.",
  },
  {
    n: "02",
    h: "Book",
    p: "Confirm space online and get your booking reference.",
  },
  {
    n: "03",
    h: "Ship",
    p: "We handle acceptance, documents, customs and uplift.",
  },
  { n: "04", h: "Track", p: "Follow live status updates until delivery." },
] as const;

export function HowItWorks() {
  return (
    <section className="padding-y">
      <div className="container padding-x">
        <Reveal className="sec-head sec-head-center">
          <span className="eyebrow eyebrow-center">How it works</span>
          <h2 className="display-h2">Booked and tracked in four steps.</h2>
        </Reveal>

        <Reveal className="relative grid grid-cols-2 gap-x-6 gap-y-10 min-[921px]:grid-cols-4 min-[921px]:gap-y-6">
          {/* the connecting line — only above 920px, sits behind the circles */}
          <div className="pointer-events-none absolute left-[12%] right-[12%] top-7 hidden h-0.5 bg-gradient-to-r from-primary-red to-secondary opacity-25 min-[921px]:block" />

          {STEPS.map((s) => (
            <div key={s.n} className="relative px-2.5 text-center">
              <span className="mx-auto mb-[22px] grid size-14 place-items-center rounded-full border border-border bg-white font-heading text-[17px] font-extrabold text-primary-red shadow-card">
                {s.n}
              </span>
              <h4 className="text-[17px] font-bold">{s.h}</h4>
              <p className="mt-2 text-[15px] text-brand-gray">{s.p}</p>
            </div>
          ))}
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-7 min-[921px]:grid-cols-2 min-[921px]:gap-6">
          <Reveal>
            <figure>
              <Image
                src={counterBooking}
                alt="A Cargoland agent booking a parcel to Accra at the counter"
                width={1600}
                height={1000}
                className="aspect-[16/10] w-full rounded-[24px] object-cover shadow-card"
                sizes="(max-width: 920px) 100vw, 50vw"
              />
              <figcaption className="mt-3.5 text-[15px] text-brand-gray">
                <b className="text-brand-black">
                  Book at our counter or online.
                </b>
                Your parcel is weighed and booked in minutes.
              </figcaption>
            </figure>
          </Reveal>

          <Reveal delay={0.1}>
            <figure>
              <Image
                src={counterTracking}
                alt="A Cargoland agent showing a customer her shipment status"
                width={1600}
                height={1000}
                className="aspect-[16/10] w-full rounded-[24px] object-cover shadow-card"
                sizes="(max-width: 920px) 100vw, 50vw"
              />
              <figcaption className="mt-3.5 text-[15px] text-brand-gray">
                <b className="text-brand-black">Track every step.</b> One
                tracking number from booking to delivery.
              </figcaption>
            </figure>
          </Reveal>
        </div>

        <div className="mt-14 text-center">
          <Link href="/book-shipment" className="btn btn-brand btn-glow btn-lg">
            Start a booking <ArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
}
