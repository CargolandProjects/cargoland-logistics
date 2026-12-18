import { Reveal } from "@/components/Reveal";

const CHIPS = [
  "Airlines",
  "Oil and gas",
  "Manufacturing and FMCG",
  "Importers and exporters",
  "E-commerce",
  "Automotive",
  "Agriculture and perishables",
  "Churches, NGOs and embassies",
  "Traders and market communities",
] as const;

export function Industries() {
  return (
    <section className="padding-y">
      <div className="container padding-x">
        <Reveal className="sec-head">
          <span className="eyebrow">Industries we serve</span>
          <h2 className="display-h2">
            Built for the businesses that keep Nigeria moving.
          </h2>
        </Reveal>

        <Reveal className="flex flex-wrap gap-3">
          {CHIPS.map((c) => (
            <span key={c} className="chip">
              {c}
            </span>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
