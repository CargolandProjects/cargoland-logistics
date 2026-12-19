import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const LICENCES = [
  {
    seal: "NCAA",
    title: "Cargo agent certification",
    body: "Nigerian Civil Aviation Authority certified cargo agent.",
    link: "#",
  },
  {
    seal: "NCAA",
    title: "Agent of foreign airlines",
    body: "Certificate of Registration as Agent of Foreign Airlines, no. NCAA/ATR/AS/AFA.188.",
    link: "#",
  },
  {
    seal: "NCS",
    title: "Licensed customs agent",
    body: "Nigeria Customs Service licensed agent at Murtala Muhammed International Airport, licence no. C6305RC1217138.",
    link: "#",
  },
  {
    seal: "CAC",
    title: "Company registration",
    body: "Cargoland Integrated Services Nigeria Limited, RC 1217138, incorporated 29 September 2014.",
    link: "#",
  },
  {
    seal: "LCCI",
    title: "Lagos Chamber of Commerce",
    body: "Member of the Lagos Chamber of Commerce and Industry, certificate no. 1065/21.",
    link: "#",
  },
] as const;

// TODO: replace each `link: "#"` with the real PDF path (e.g. /certificates/ncaa-cargo-agent.pdf)

export default function LicencesPageContent() {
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
            Licences and accreditations
          </span>

          <h1 className="mb-5 max-w-[900px] text-[clamp(38px,4.6vw,62px)] font-extrabold leading-[1.02] tracking-[-.028em]">
            Licensed, accredited <span className="grad">and accountable.</span>
          </h1>

          <p className="max-w-[600px] text-[19px] leading-[1.65] text-white/[.76]">
            Every certificate below can be viewed or downloaded. Contact us for
            certified copies.
          </p>
        </div>
      </section>

      <section className="max-[920px]:py-[88px] py-[120px]">
        <div className="container padding-x">
          <div className="grid grid-cols-1 gap-5 min-[921px]:grid-cols-2">
            {LICENCES.map((l, i) => (
              <Reveal
                key={l.title}
                delay={i * 0.08}
                className="flex flex-col items-start gap-6 rounded-[18px] border border-border bg-white p-[30px] transition-[transform,box-shadow] duration-300 hover:-translate-y-[3px] hover:shadow-card min-[601px]:flex-row"
              >
                <div
                  className="grid size-[84px] shrink-0 place-items-center rounded-full font-heading text-[15px] font-extrabold tracking-[.04em] text-white"
                  style={{
                    background:
                      "radial-gradient(circle at 30% 25%, var(--secondary), var(--dark-navy))",
                    boxShadow:
                      "0 0 0 5px #fff, 0 0 0 6px var(--border), 0 10px 24px rgba(11,10,46,.25)",
                  }}
                >
                  {l.seal}
                </div>

                <div>
                  <h3 className="font-sans text-xl font-bold leading-[1.3] tracking-[-.01em]">
                    {l.title}
                  </h3>
                  <p className="mb-[14px] mt-2 text-[15.5px] text-gray-600">
                    {l.body}
                  </p>
                  <a
                    href={l.link}
                    className="inline-flex items-center gap-[6px] text-[14.5px] font-semibold text-primary-red"
                  >
                    View certificate <ArrowRight className="size-[1.06em]" />
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
