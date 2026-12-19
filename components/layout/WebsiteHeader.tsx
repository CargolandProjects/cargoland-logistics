"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Clock, Mail, MapPin, Phone } from "lucide-react";

import { cargolandLogo } from "@/assets/images";

// const NAV = [
//   { href: "/", label: "Home" },
//   { href: "/services", label: "Services" },
//   { href: "/airlines", label: "For Airlines" },
//   { href: "/licences", label: "Licences" },
//   { href: "/about", label: "About" },
//   { href: "/contact", label: "Contact" },
// ] as const;

const NAV = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/airlines", label: "For Airlines" },
  { href: "/licenses", label: "Licences" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export function WebsiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setMenuOpen(false), [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={`sticky top-0 z-40 border-b border-white/[.08] backdrop-blur-md transition-colors duration-300 ${
        scrolled ? "bg-dark-navy/95" : "bg-[#2D2D4C]"
      }`}
    >
      {/* Topbar — collapses on scroll */}
      <div
        className={`overflow-hidden border-b border-white/[.07] max-md:hidden text-[12.5px] text-white/60 transition-all duration-300 ease-out ${
          scrolled ? "max-h-0 opacity-0" : "max-h-9 opacity-100"
        }`}
      >
        <div className="container padding-x flex h-9 items-center justify-between">
          <div className="flex items-center gap-6">
            <a
              href="tel:+2348127631001"
              className="inline-flex items-center gap-1.5 text-[13px] hover:text-white"
            >
              <Phone className="size-3" />
              +234 812 763 1001
            </a>
            <a
              href="mailto:info@cargoland.africa"
              className="inline-flex items-center gap-1.5 text-[13px] hover:text-white"
            >
              <Mail className="size-3" />
              info@cargoland.africa
            </a>
          </div>
          <div className="hidden items-center gap-6 lg:flex">
            <span className="inline-flex items-center gap-1.5 text-[13px]">
              <MapPin className="size-3" />
              SAHCO Cargo Terminal, MMIA Lagos
            </span>
            <span className="inline-flex items-center gap-1.5 text-[13px]">
              <Clock className="size-3" />
              Mon to Fri 8:30am to 5:30pm · Sat 10am to 2pm
            </span>
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div className="container padding-x flex h-[76px] items-center gap-7">
        <Link
          href="/"
          className="flex items-center rounded-ctl bg-white px-3 py-1.5"
          aria-label="Cargoland Logistics home"
        >
          <Image
            src={cargolandLogo}
            alt="Cargoland Logistics"
            className="w-[81px] md:w-[98px]"
            width={190}
            height={38}
            priority
          />
        </Link>

        {/* Desktop nav — breakpoint only, always visible at lg+ regardless of menuOpen */}
        <nav className="ml-2 hidden items-center gap-0.5 lg:flex">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`relative rounded-[10px] px-3.5 py-2 text-[15px] font-medium transition-colors ${
                isActive(n.href)
                  ? "text-white after:absolute after:inset-x-3.5 after:bottom-0.5 after:h-0.5 after:rounded-full after:bg-primary-red"
                  : "text-white/70 hover:text-white"
              }`}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-4">
          <Link
            href="/track-shipment"
            className="hidden text-[15px] font-medium text-white/70 hover:text-white lg:inline"
          >
            Track
          </Link>
          <Link
            href="/login"
            className="hidden text-[15px] font-medium text-white/70 hover:text-white lg:inline"
          >
            Log in
          </Link>
          <Link href="/book-shipment" className="btn btn-brand max-md:hidden!">
            Book a shipment <ArrowRight />
          </Link>

          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
            className="grid size-10 place-items-center rounded-md text-white lg:hidden"
          >
            <span className="flex flex-col items-center justify-center gap-[5px]">
              <span
                className="block h-0.5 w-6 rounded bg-white transition duration-[250ms]"
                style={{
                  transform: menuOpen
                    ? "translateY(7px) rotate(45deg)"
                    : "none",
                }}
              />
              <span
                className="block h-0.5 w-6 rounded bg-white transition duration-[250ms]"
                style={{ opacity: menuOpen ? 0 : 1 }}
              />
              <span
                className="block h-0.5 w-6 rounded bg-white transition duration-[250ms]"
                style={{
                  transform: menuOpen
                    ? "translateY(-7px) rotate(-45deg)"
                    : "none",
                }}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile dropdown — breakpoint-gated (lg:hidden) AND only mounted when menuOpen.
          Two independent gates: the state decides whether it exists, the breakpoint
          decides whether it renders. At lg+ it's always off, so no resize edge case. */}
      {menuOpen && (
        <nav className="absolute inset-x-0 top-full z-50 flex flex-col gap-0.5 border-b border-white/10 bg-dark-navy px-5 pb-6 pt-4 lg:hidden">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              onClick={() => setMenuOpen(false)}
              className="rounded-[10px] px-3 py-3.5 text-[17px] font-medium text-white/70 hover:text-white"
            >
              {n.label}
            </Link>
          ))}
          <Link
            href="/track-shipment"
            onClick={() => setMenuOpen(false)}
            className="rounded-[10px] px-3 py-3.5 text-[17px] font-medium text-white/70 hover:text-white"
          >
            Track a shipment
          </Link>
          <Link
            href="/login"
            onClick={() => setMenuOpen(false)}
            className="rounded-[10px] px-3 py-3.5 text-[17px] font-medium text-white/70 hover:text-white"
          >
            Log in
          </Link>
        </nav>
      )}
    </header>
  );
}
