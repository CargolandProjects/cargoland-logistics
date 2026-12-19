import AboutPageContent from "@/components/new-website/AboutPageContent";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Cargoland Logistics",
  description:
    "The freight and logistics division of Cargoland Group — headquartered in Lagos since 2014. Air, sea and road freight across West Africa through our teams, agents and airline partners.",
  keywords: [
    "Cargoland Logistics",
    "Cargoland Group",
    "freight company Lagos",
    "logistics company Nigeria",
    "West Africa freight forwarding",
    "Shadrach Ohai Cargoland",
  ],
  openGraph: {
    title: "Cargoland Logistics | About Us",
    description:
      "Connecting West Africa to the world since 2014 — our vision, mission, values and leadership.",
  },
};

export default function AboutPage() {
  return <AboutPageContent />;
}
