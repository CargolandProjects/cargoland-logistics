import { WebsiteFooter } from "@/components/layout/WebsiteFooter";
import { WebsiteHeader } from "@/components/layout/WebsiteHeader";
import { ClosingCTA } from "@/components/new-website/home/ClosingCTA";
import { WhatsAppButton } from "@/components/new-website/home/WhatsAppButton";

export default function HomeLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="website-scope">
      <WebsiteHeader />
      <div className="w-full bg-white">
        {children}
        <ClosingCTA />
        <WhatsAppButton />
        <WebsiteFooter />
      </div>
    </div>
  );
}
