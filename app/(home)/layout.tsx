import { WebsiteFooter } from "@/components/layout/WebsiteFooter";
import { WebsiteHeader } from "@/components/layout/WebsiteHeader";
import { ClosingCTA } from "@/components/new-website/home/ClosingCTA";

export default function HomeLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="website-scope">
      <WebsiteHeader />
      {/* <ContactHeader />
      <MainHeader /> */}
      <div className="w-full bg-white">
        {children}
        <ClosingCTA />
        <WebsiteFooter />
      </div>
    </div>
  );
}
