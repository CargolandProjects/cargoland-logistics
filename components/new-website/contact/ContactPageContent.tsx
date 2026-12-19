// app/(marketing)/contact/page.tsx
import { Box, MapPin, Phone, Plane } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { ContactForm } from "@/components/new-website/contact/ContactForm";

const CARDS = [
  {
    Icon: MapPin,
    title: "Head office",
    body: (
      <>
        303D, 2nd Floor, SAHCO Commercial Building, Cargo Terminal, Murtala Muhammed
        International Airport, Ikeja, Lagos
      </>
    ),
  },
  {
    Icon: Plane,
    title: "MMA2 Terminal office",
    body: (
      <>
        2nd Floor, MMA2 Terminal, Murtala Muhammed International Airport, Lagos, Nigeria
      </>
    ),
  },
  {
    Icon: Box,
    title: "Warehouse",
    body: <>185 Akowonjo Road, Shobo Bus Stop, Akowonjo, Lagos</>,
  },
  {
    Icon: MapPin,
    title: "Port Harcourt office",
    // TODO: replace placeholder street
    body: <>[Street], Port Harcourt, Rivers State</>,
  },
];

const CARD_CLS =
  "flex gap-[18px] rounded-[18px] border border-border bg-white p-6";
const CARD_ICON_BOX_CLS =
  "grid size-[46px] shrink-0 place-items-center rounded-[12px] bg-[#FFF0F0]";

export default function ContactPageContent() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-dark-navy text-white">
        <div aria-hidden className="mesh-backdrop absolute inset-[-20%] -z-10" />

        <div className="container padding-x pb-[100px] pt-[110px]">
          <span className="pill mb-[26px]">
            <span className="pill-dot" />
            Contact
          </span>

          <h1 className="mb-5 max-w-[900px] font-heading text-[clamp(38px,4.6vw,62px)] font-extrabold leading-[1.02] tracking-[-.028em]">
            Talk to a person, <span className="grad">not a form.</span>
          </h1>

          <p className="max-w-[600px] text-[19px] leading-[1.65] text-white/[.76]">
            Call, WhatsApp or visit us at either of our airport offices. We reply to
            emails within one working day.
          </p>
        </div>
      </section>

      <section className="max-[920px]:py-[88px] py-[120px]">
        <div className="container padding-x grid grid-cols-1 items-start gap-12 min-[921px]:grid-cols-2">
          <div className="grid gap-4">
            {CARDS.map(({ Icon, title, body }) => (
              <Reveal key={title} className={CARD_CLS}>
                <div className={CARD_ICON_BOX_CLS}>
                  <Icon className="size-[22px] text-primary-red" />
                </div>
                <div>
                  <h3 className="font-sans text-xl font-bold leading-[1.3] tracking-[-.01em]">
                    {title}
                  </h3>
                  <p className="mt-1 text-[15.5px] text-gray-600">{body}</p>
                </div>
              </Reveal>
            ))}

            <Reveal className={CARD_CLS}>
              <div className={CARD_ICON_BOX_CLS}>
                <Phone className="size-[22px] text-primary-red" />
              </div>
              <div>
                <h3 className="font-sans text-xl font-bold leading-[1.3] tracking-[-.01em]">
                  Phone and email
                </h3>
                <p className="mt-1 text-[15.5px] text-gray-600">
                  <a
                    href="tel:+2348127631001"
                    className="text-[15.5px] font-semibold text-brand-black"
                  >
                    +234 812 763 1001
                  </a>
                  <br />
                  <a
                    href="tel:+2348039231045"
                    className="text-[15.5px] font-semibold text-brand-black"
                  >
                    +234 803 923 1045
                  </a>
                  <br />
                  <a
                    href="mailto:info@cargoland.africa"
                    className="text-[15.5px] font-semibold text-brand-black"
                  >
                    info@cargoland.africa
                  </a>
                </p>
                <p className="mt-1 text-[15.5px] text-gray-600">
                  Monday to Friday 8:30am to 5:30pm · Saturday 10am to 2pm
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}