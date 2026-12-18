"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal } from "@/components/Reveal";

const FAQS = [
  {
    q: "How do I track my shipment?",
    a: "Enter your tracking number in the tracking box at the top of this page. You'll see each status update from pickup to delivery.",
  },
  {
    q: "Which shipping options do you offer?",
    a: "Air, ocean and road freight, plus customs clearing, warehousing and charters.",
  },
  {
    q: "How is the price calculated?",
    a: "By mode, route and chargeable weight (actual or volumetric, whichever is greater). Use Get a quote for a live rate.",
  },
  {
    q: "Do you clear goods through customs?",
    a: "Yes. We are a licensed Nigeria Customs agent at Murtala Muhammed International Airport.",
  },
  {
    q: "What if my shipment is delayed or lost?",
    a: "Contact your Cargoland contact or our support line straight away. We trace the shipment with the carrier and keep you updated in writing.",
  },
] as const;

// Matches the original --ease curve. Framer accepts a cubic-bezier array.
const EASE: [number, number, number, number] = [0.2, 0.7, 0.2, 1];

export function FAQs() {
  return (
    <section className="bg-background-screen padding-y">
      <div className="container padding-x grid grid-cols-1 gap-12 min-[921px]:grid-cols-[.8fr_1.2fr] min-[921px]:gap-20">
        <Reveal>
          <span className="eyebrow mb-4">Questions</span>
          <h2 className="display-h2">Frequently asked questions</h2>
          <p className="mt-4 text-base text-brand-gray">
            Can&apos;t find your answer?{" "}
            <Link href="/contact" className="font-semibold text-primary-red">
              Contact us
            </Link>{" "}
            or call +234 812 763 1001.
          </p>
        </Reveal>

        <Reveal>
          {FAQS.map((f, i) => (
            <FAQItem key={f.q} q={f.q} a={f.a} defaultOpen={i === 0} />
          ))}
        </Reveal>
      </div>
    </section>
  );
}

function FAQItem({
  q,
  a,
  defaultOpen = false,
}: {
  q: string;
  a: string;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();

  return (
    <div
      className={`mb-3 rounded-[16px] border bg-white px-6 py-5 transition-[box-shadow,border-color] duration-200 ${
        open ? "border-transparent shadow-card" : "border-border"
      }`}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={id}
        className="flex w-full cursor-pointer items-center justify-between gap-4 text-left text-[16.5px] font-semibold"
      >
        <span>{q}</span>
        <motion.span
          animate={{
            rotate: open ? 45 : 0,
            backgroundColor: open ? "#E31E24" : "#F6F6FB",
            color: open ? "#ffffff" : "#E31E24",
          }}
          transition={{ duration: 0.25, ease: EASE }}
          className="grid size-7 shrink-0 place-items-center rounded-full text-lg leading-none"
        >
          +
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="content"
            id={id}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="overflow-hidden"
          >
            <p className="mt-3 text-base text-brand-gray">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
