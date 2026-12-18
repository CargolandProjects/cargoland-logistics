"use client";

import ChooseFreight from "@/components/deprecated-website-pages/home/ChooseFreight";
import Faqs from "@/components/deprecated-website-pages/home/Faqs";
import HowItWorks from "@/components/deprecated-website-pages/home/HowItWorks";
import LivePrices from "@/components/deprecated-website-pages/home/LivePrices";
import WhyChooseUs from "@/components/deprecated-website-pages/home/WhyChooseUs";
import { Facts } from "@/components/new-website/home/Facts";
import { Hero } from "@/components/new-website/home/Hero";
import { Services } from "@/components/new-website/home/Services";
import { WhyUs } from "@/components/new-website/home/WhyUs";
// import { useSession } from "@/lib/hooks/useSession";

export default function HomePage() {
  // const { session, status, isTeamMember } = useSession();

  // console.log("Session:", session, status, isTeamMember);
  return (
    <div>
      <Hero />
      <Facts />
      <Services />
      <WhyUs />
      <WhyChooseUs />
      <LivePrices />
      <HowItWorks />
      <Faqs />
    </div>
  );
}
