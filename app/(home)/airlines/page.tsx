import AirlinesPageContent from "@/components/new-website/AirlinePageContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "For Airlines & Partners",
  description:
    "Cargo GSA and GSSA services in Nigeria for foreign airlines. NCAA-registered agent (NCAA/ATR/AS/AFA.188) with digital sales, terminal coordination and settlement within 48 hours.",
  keywords: [
    "cargo GSA Nigeria",
    "cargo GSSA Lagos",
    "airline cargo sales agent Nigeria",
    "air cargo partnership Lagos",
    "foreign airline agent Nigeria",
    "NCAA registered cargo agent",
  ],
  openGraph: {
    title: "Cargoland | For Airlines & Partners",
    description:
      "Your cargo sales partner in Nigeria — GSA, GSSA, block space, charters and settlement in 48 hours.",
  },
};
export default function AirlinesPage() {
  return <AirlinesPageContent />;
}
