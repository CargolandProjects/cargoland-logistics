import PopularRoutes from "@/components/deprecated-website-pages/pricing/PopularRoutes";
import PricingHero from "@/components/deprecated-website-pages/pricing/PricingHero";
import PricingLivePrices from "@/components/deprecated-website-pages/pricing/PricingLivePrices";

export const metadata = {
  title: "Freight Rates & Pricing",
  description: "Transparent pricing for air freight, ocean shipping, and road haulage. Get cost estimates for domestic and international cargo.",
  keywords: ["freight costs Nigeria", "shipping rates UK", "cargo pricing", "logistics quotes"],
  openGraph: {
    title: "Cargoland Pricing & Freight Rates",
    description: "Affordable and transparent shipping costs across the globe.",
  },
};

export default function PricingPage() {
  return (
    <div>
      <PricingHero />
      {/* <PopularRoutes /> */}
      <PricingLivePrices />
    </div>
  );
}
