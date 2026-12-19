import LicencesPageContent from "@/components/new-website/LicensesPageContent";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Licences & Accreditations",
  description:
    "NCAA-certified cargo agent, licensed Nigeria Customs agent (C6305RC1217138), CAC-registered (RC 1217138) and LCCI member. Every certificate available on request.",
  keywords: [
    "NCAA cargo agent",
    "Nigeria Customs licensed agent",
    "CAC registered freight company",
    "LCCI logistics member",
    "licensed customs broker Lagos",
    "NCAA ATR AS AFA 188",
  ],
  openGraph: {
    title: "Cargoland | Licences & Accreditations",
    description:
      "Licensed, accredited and accountable. NCAA, Nigeria Customs, CAC and LCCI certificates.",
  },
};

export default function LicencesPage() {
  return <LicencesPageContent />
}
