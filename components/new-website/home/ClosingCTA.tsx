import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";

export function ClosingCTA() {
  return (
    <section className="relative isolate overflow-hidden border-b border-white/[.08] bg-dark-navy py-24 text-white">
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(50% 120% at 85% 50%, rgba(227,30,36,.35), transparent 70%)," +
            "radial-gradient(40% 100% at 10% 50%, rgba(43,38,144,.7), transparent 70%)",
        }}
      />

      <div className="container padding-x flex flex-col items-start justify-between gap-10 min-[921px]:flex-row min-[921px]:items-center">
        <div>
          <h2 className="display-h2 mb-3">Ready to move your cargo?</h2>
          <p className="text-lg text-white/[.72]">
            Get a live price in under a minute, or talk to our team at the airport.
          </p>
        </div>

        <div className="flex flex-wrap gap-3.5">
          <Link href="/book-shipment" className="btn btn-brand btn-glow btn-lg">
            Book a shipment <ArrowRight />
          </Link>
          <a href="tel:+2348127631001" className="btn btn-glass btn-lg">
            <Phone /> +234 812 763 1001
          </a>
        </div>
      </div>
    </section>
  );
}