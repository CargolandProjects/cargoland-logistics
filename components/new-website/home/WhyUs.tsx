import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, ShieldCheck, Tag, User } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { teamPic } from "@/assets/images";

const REASONS = [
  {
    Icon: ShieldCheck,
    title: "Licensed and accountable",
    body: "Certified by the NCAA and licensed by Nigeria Customs, so your cargo is handled by the book.",
  },
  {
    Icon: MapPin,
    title: "At the airport every day",
    body: "Problems are solved on the spot at MMIA, not by email.",
  },
  {
    Icon: Tag,
    title: "Clear prices",
    body: "Live per-kilo rates online, with no surprises at delivery.",
  },
  {
    Icon: User,
    title: "One point of contact",
    body: "A named person from booking to delivery.",
  },
] as const;

export function WhyUs() {
  return (
    <section className="bg-background-screen padding-y">
      <div className="container padding-x grid grid-cols-1 items-center gap-12 min-[921px]:grid-cols-2 min-[921px]:gap-20">
        <Reveal className="relative">
          <Image
            src={teamPic}
            alt="The Cargoland team in uniform at the SAHCO cargo terminal, Lagos"
            width={1200}
            height={1600}
            className="h-[400px] w-full rounded-[24px] object-cover shadow-card min-[921px]:h-[560px]"
            sizes="(max-width: 920px) 100vw, 50vw"
          />
          <div className="absolute bottom-9 left-4 flex max-w-[330px] items-center gap-3.5 rounded-[16px] bg-white px-5 py-4 shadow-hero animate-[bob_5s_ease-in-out_infinite] min-[921px]:-left-7">
            <div className="grid size-11 shrink-0 place-items-center rounded-ctl bg-primary-red text-white">
              <MapPin className="size-5" />
            </div>
            <div>
              <b className="block text-[15px] text-brand-black">
                Inside the cargo terminal
              </b>
              <span className="text-[13px] text-brand-gray">
                303D, SAHCO Commercial Building, MMIA
              </span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <span className="eyebrow">Why clients choose us</span>
          <h2 className="display-h2">On the ground where your cargo moves.</h2>

          <div className="mb-10 mt-8 grid grid-cols-1 gap-x-8 gap-y-7 min-[601px]:grid-cols-2">
            {REASONS.map(({ Icon, title, body }) => (
              <div key={title}>
                <Icon className="mb-3 size-6 text-primary-red" />
                <h4 className="mb-1.5 text-[17px] font-bold">{title}</h4>
                <p className="text-[15px] text-brand-gray">{body}</p>
              </div>
            ))}
          </div>

          <Link href="/about" className="btn btn-navy">
            About Cargoland <ArrowRight />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}