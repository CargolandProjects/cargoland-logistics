import TrackShipment from "@/components/deprecated-website-pages/home/TrackShipment";
import Footer from "@/components/layout/Footer";
import { WebsiteHeader } from "@/components/layout/WebsiteHeader";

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
        <TrackShipment />
        <Footer />
      </div>
    </div>
  );
}
