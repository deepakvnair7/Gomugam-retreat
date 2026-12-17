"use client";

import React, { useEffect, useRef, useState } from "react";
import { Mail, Menu, Phone, X } from "lucide-react";
import { ResortLogo } from "@/components/ui/ResortLogo";
import { MAIN_NAV_ITEMS, RESORT_IDENTITY } from "@/lib/data/dev-resort-data";

interface SiteHeaderProps {
  onBookNowClick: () => void;
}

export function SiteHeader({ onBookNowClick }: SiteHeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mobileCloseBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 48);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
      mobileCloseBtnRef.current?.focus();
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const headerVariant = isScrolled ? "dark" : "light";

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          isScrolled
            ? "bg-ivory/98 text-charcoal border-b border-sand shadow-[0_8px_28px_-14px_rgba(24,26,24,0.14)] backdrop-blur-sm"
            : "bg-gradient-to-b from-charcoal/55 via-charcoal/22 to-transparent text-ivory"
        }`}
      >
        {/* Desktop Two-Level Header */}
        <div className="hidden lg:block max-w-[1440px] mx-auto px-8 xl:px-14">
          {/* Upper tier */}
          <div
            className={`grid grid-cols-[1fr_auto_1fr] items-center transition-all duration-300 ${
              isScrolled ? "py-3" : "py-4"
            }`}
          >
            {/* Left Direct Contact Controls */}
            <div className="flex items-center gap-5 text-[11px] tracking-[0.2em] uppercase">
              <a
                href={RESORT_IDENTITY.phoneHref}
                aria-label={`Call reservations at ${RESORT_IDENTITY.phoneDisplay}`}
                className="inline-flex items-center gap-2 py-1.5 hover:opacity-75 transition-opacity"
                title={RESORT_IDENTITY.phoneDisplay}
              >
                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="tracking-[0.16em]">
                  {RESORT_IDENTITY.phoneDisplay}
                </span>
              </a>

              <a
                href={RESORT_IDENTITY.emailHref}
                aria-label={`Email reservations at ${RESORT_IDENTITY.emailDisplay}`}
                className="inline-flex items-center gap-2 py-1.5 hover:opacity-75 transition-opacity"
                title={RESORT_IDENTITY.emailDisplay}
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden xl:inline tracking-[0.16em]">
                  Enquire
                </span>
              </a>
            </div>

            {/* Centered Brand Crest */}
            <a
              href="#home"
              aria-label="Gomugam Retreat Home"
              className="justify-self-center py-0.5"
            >
              <ResortLogo variant={headerVariant} compact={isScrolled} />
            </a>

            {/* Right Prominent Book Now Action */}
            <div className="flex justify-end">
              <button
                type="button"
                onClick={onBookNowClick}
                className={`px-6 py-2.5 text-[11px] font-medium tracking-[0.22em] uppercase transition-colors duration-200 cursor-pointer ${
                  isScrolled
                    ? "bg-forest text-ivory hover:bg-forest-deep"
                    : "bg-white text-charcoal hover:bg-ivory"
                }`}
              >
                Book Now
              </button>
            </div>
          </div>

          {/* Lower Navigation Tier */}
          <nav
            aria-label="Primary navigation"
            className={`border-t transition-colors duration-300 ${
              isScrolled ? "border-sand py-2.5" : "border-white/20 py-3"
            }`}
          >
            <ul className="flex items-center justify-center gap-6 xl:gap-8">
              {MAIN_NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="editorial-link text-[11px] font-medium tracking-[0.22em] uppercase py-1"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Mobile & Tablet Header */}
        <div className="flex lg:hidden items-center justify-between px-4 sm:px-6 py-3.5">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label="Open navigation menu"
            className="p-2 -ml-2 inline-flex items-center justify-center cursor-pointer"
          >
            <Menu className="w-5 h-5" aria-hidden="true" />
          </button>

          <a href="#home" aria-label="Gomugam Retreat Home">
            <ResortLogo variant={headerVariant} compact />
          </a>

          <button
            type="button"
            onClick={onBookNowClick}
            className={`px-3.5 py-2 text-[10px] font-medium tracking-[0.2em] uppercase transition-colors cursor-pointer ${
              isScrolled
                ? "bg-forest text-ivory"
                : "bg-white text-charcoal"
            }`}
          >
            Book
          </button>
        </div>
      </header>

      {/* Mobile Full-Screen Slide-Out Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
          className="fixed inset-0 z-50 bg-forest text-ivory flex flex-col justify-between px-6 py-6 overflow-y-auto lg:hidden"
        >
          <div className="flex items-center justify-between border-b border-ivory/15 pb-4">
            <ResortLogo variant="light" compact />
            <button
              ref={mobileCloseBtnRef}
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close navigation menu"
              className="p-2 -mr-2 text-ivory hover:text-gold transition-colors cursor-pointer"
            >
              <X className="w-6 h-6" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile primary navigation" className="my-8">
            <ul className="space-y-4">
              {MAIN_NAV_ITEMS.map((item, idx) => (
                <li
                  key={item.href}
                  className="border-b border-ivory/10 pb-3"
                >
                  <a
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-baseline justify-between group"
                  >
                    <span className="font-serif text-2xl tracking-[0.06em] group-hover:text-gold transition-colors">
                      {item.label}
                    </span>
                    <span className="text-[10px] tracking-[0.24em] text-ivory/55">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-5 border-t border-ivory/15 pt-5">
            <div className="flex flex-col gap-2 text-xs text-ivory/85">
              <a
                href={RESORT_IDENTITY.phoneHref}
                className="inline-flex items-center gap-2 hover:text-gold"
              >
                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{RESORT_IDENTITY.phoneDisplay}</span>
              </a>
              <a
                href={RESORT_IDENTITY.emailHref}
                className="inline-flex items-center gap-2 hover:text-gold"
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{RESORT_IDENTITY.emailDisplay}</span>
              </a>
            </div>

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onBookNowClick();
              }}
              className="w-full py-3.5 bg-ivory text-charcoal text-[11px] font-medium tracking-[0.22em] uppercase hover:bg-sand transition-colors cursor-pointer"
            >
              Check Availability
            </button>
          </div>
        </div>
      )}
    </>
  );
}
