import ServicesPageContent from "@/components/new-website/ServicesPageContent";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Freight Services",
  description:
    "Air freight, customs clearing, bonded warehousing, ocean and road freight, and aircraft or vessel charters from our office at Murtala Muhammed International Airport, Lagos.",
  keywords: [
    "freight services Lagos",
    "air freight Nigeria",
    "customs clearing agent Lagos",
    "bonded warehousing Nigeria",
    "ocean freight Lagos",
    "road freight West Africa",
    "aircraft charter Nigeria",
    "vessel charter Lagos",
  ],
  openGraph: {
    title: "Cargoland Freight Services | Air, Ocean & Road",
    description:
      "Air, ocean and road freight, customs clearing, bonded warehousing and charters — handled end to end.",
  },
};

export default function ServicesPage() {
  return <ServicesPageContent />;
}
