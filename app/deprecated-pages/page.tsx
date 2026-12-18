"use client";

import ChooseFreight from "@/components/deprecated-website-pages/home/ChooseFreight";
import Faqs from "@/components/deprecated-website-pages/home/Faqs";
import HowItWorks from "@/components/deprecated-website-pages/home/HowItWorks";
import LivePrices from "@/components/deprecated-website-pages/home/LivePrices";
import Stats from "@/components/deprecated-website-pages/home/Stats";
import WhyChooseUs from "@/components/deprecated-website-pages/home/WhyChooseUs";
import Hero from "@/components/deprecated-website-pages/home/Hero";
// import { useSession } from "@/lib/hooks/useSession";

export default function HomePage() {
  // const { session, status, isTeamMember } = useSession();

  // console.log("Session:", session, status, isTeamMember);
  return (
    <div>
      <Hero />
      <Stats />
      <ChooseFreight />
      <WhyChooseUs />
      {/* <ShippingPrices /> */}
      <LivePrices />
      <HowItWorks />
      <Faqs />
    </div>
  );
}
