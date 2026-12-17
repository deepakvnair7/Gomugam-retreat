"use client";

import React, { useEffect, useState } from "react";
import { X } from "lucide-react";
import { ResortLogo } from "@/components/ui/ResortLogo";
import { MAIN_NAV_ITEMS, RESORT_IDENTITY } from "@/lib/data/dev-resort-data";

type PolicyType = "privacy" | "terms" | "cancellation" | null;

const POLICY_COPY: Record<
  Exclude<PolicyType, null>,
  { title: string; summary: string; points: string[] }
> = {
  privacy: {
    title: "Privacy Policy (Phase 1 Draft)",
    summary:
      "Gomugam Retreat collects guest contact and reservation details solely to administer stay enquiries, arrivals, and regulatory guest registration in Kerala.",
    points: [
      "Personal details are never sold or shared with unauthorised third-party brokers.",
      "Online payment processing will occur through PCI-compliant gateway tokenization in Phase 5.",
      "Guests may request data inspection or deletion via reservations@gomugamretreat.in.",
    ],
  },
  terms: {
    title: "Booking & Stay Terms (Phase 1 Draft)",
    summary:
      "Check-in begins at 2:00 PM and check-out is at 11:00 AM. Sample rates displayed during Phase 1 are illustrative development figures subject to final PMS confirmation.",
    points: [
      "Valid government photo identification or passport is required upon arrival per Indian hospitality regulations.",
      "Maximum occupancy varies by suite category (3 to 6 guests).",
      "No promo codes or concealed dynamic markups apply to direct reservations.",
    ],
  },
  cancellation: {
    title: "Cancellation & Refund Policy (Phase 1 Draft)",
    summary:
      "Standard seasonal reservations may be modified or cancelled without penalty up to 7 days prior to arrival (14 days during peak December–January dates).",
    points: [
      "Approved refunds are settled directly to the original payment method within 7–10 business days.",
      "Monsoon Ayurveda programmes carry bespoke rescheduling flexibility in case of travel advisories.",
    ],
  },
};

export function Footer() {
  const [activePolicy, setActivePolicy] = useState<PolicyType>(null);

  useEffect(() => {
    if (!activePolicy) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActivePolicy(null);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [activePolicy]);

  return (
    <footer className="bg-charcoal text-ivory pt-16 pb-12 px-6 sm:px-10 xl:px-14 border-t border-charcoal">
      <div className="max-w-[1320px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-14 border-b border-ivory/12">
          {/* Brand Crest & Address */}
          <div className="md:col-span-5 space-y-5">
            <ResortLogo variant="light" />
            <div className="text-xs sm:text-sm text-ivory/75 font-light leading-relaxed pt-2">
              {RESORT_IDENTITY.addressLines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
            <div className="space-y-1 text-xs text-ivory/85">
              <p>
                <a
                  href={RESORT_IDENTITY.phoneHref}
                  className="hover:text-gold transition-colors"
                >
                  {RESORT_IDENTITY.phoneDisplay}
                </a>
              </p>
              <p>
                <a
                  href={RESORT_IDENTITY.emailHref}
                  className="hover:text-gold transition-colors"
                >
                  {RESORT_IDENTITY.emailDisplay}
                </a>
              </p>
            </div>
          </div>

          {/* Sanctuary Navigation */}
          <div className="md:col-span-4">
            <p className="text-eyebrow text-gold mb-4">The Sanctuary</p>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-6 text-xs tracking-[0.14em] uppercase text-ivory/80">
              {MAIN_NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="hover:text-gold transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Policies & Hours */}
          <div className="md:col-span-3">
            <p className="text-eyebrow text-gold mb-4">Guest Information</p>
            <ul className="space-y-2.5 text-xs text-ivory/80">
              <li>
                Check-in {RESORT_IDENTITY.checkInTime} · Check-out{" "}
                {RESORT_IDENTITY.checkOutTime}
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setActivePolicy("privacy")}
                  className="hover:text-gold transition-colors text-left cursor-pointer"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setActivePolicy("terms")}
                  className="hover:text-gold transition-colors text-left cursor-pointer"
                >
                  Booking &amp; Stay Terms
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setActivePolicy("cancellation")}
                  className="hover:text-gold transition-colors text-left cursor-pointer"
                >
                  Cancellation &amp; Refund Policy
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Brandvaro Innovation Credit */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] text-ivory/55 tracking-[0.12em]">
          <p>
            &copy; {new Date().getFullYear()} Gomugam Retreat, Kumarakom. All
            rights reserved.
          </p>
          <p className="uppercase tracking-[0.18em] text-[10px]">
            Digital Architecture by{" "}
            <span className="text-ivory/80">Brandvaro Innovation</span>
          </p>
        </div>
      </div>

      {/* Policy Preview Modal */}
      {activePolicy && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="policy-modal-title"
          className="fixed inset-0 z-50 bg-charcoal/75 flex items-center justify-center p-4"
          onClick={() => setActivePolicy(null)}
        >
          <div
            className="bg-ivory text-charcoal border border-sand max-w-[560px] w-full p-7 sm:p-9 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-sand pb-4">
              <h3
                id="policy-modal-title"
                className="font-serif text-2xl text-charcoal"
              >
                {POLICY_COPY[activePolicy].title}
              </h3>
              <button
                type="button"
                onClick={() => setActivePolicy(null)}
                aria-label="Close policy dialog"
                className="p-1 text-muted hover:text-charcoal cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <p className="mt-4 text-sm text-muted leading-relaxed">
              {POLICY_COPY[activePolicy].summary}
            </p>
            <ul className="mt-5 space-y-2.5 text-xs text-charcoal/85">
              {POLICY_COPY[activePolicy].points.map((pt) => (
                <li key={pt} className="flex items-start gap-2.5">
                  <span className="w-2 h-px bg-gold mt-2 shrink-0" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </footer>
  );
}
