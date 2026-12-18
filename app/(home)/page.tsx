"use client";

import { AirlineBand } from "@/components/new-website/home/AirLineBand";
import { Facts } from "@/components/new-website/home/Facts";
import { FAQs } from "@/components/new-website/home/Faqs";
import { Hero } from "@/components/new-website/home/Hero";
import { HowItWorks } from "@/components/new-website/home/HowItWorks";
import { Industries } from "@/components/new-website/home/Industries";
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
      <HowItWorks />
      <AirlineBand />
      <Industries />

      <FAQs />
    </div>
  );
}
