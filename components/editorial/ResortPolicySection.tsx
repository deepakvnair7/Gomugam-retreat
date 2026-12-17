import React from "react";
import {
  RESORT_IDENTITY,
  RESORT_POLICY_RULES,
} from "@/lib/data/dev-resort-data";

export function ResortPolicySection() {
  return (
    <section
      id="resort-policy"
      aria-labelledby="resort-policy-heading"
      className="py-20 lg:py-28 px-6 sm:px-10 xl:px-14 bg-sand/30 border-t border-sand scroll-mt-24"
    >
      <div className="max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Summary & Key Property Standards */}
        <div className="lg:col-span-4 lg:sticky lg:top-28">
          <p className="text-eyebrow text-gold mb-3">
            Resort Policy &amp; House Rules
          </p>
          <h2
            id="resort-policy-heading"
            className="text-editorial-h2 uppercase text-charcoal font-normal"
          >
            Stewardship &amp; Sanctuary Etiquette
          </h2>
          <p className="mt-4 text-sm sm:text-[15px] leading-[1.85] text-muted font-light">
            To preserve quiet privacy, architectural heritage, and Kumarakom&apos;s
            fragile backwater ecology, all stays at Gomugam Retreat are
            governed by the following property guidelines.
          </p>

          <dl className="mt-8 border-t border-charcoal/15 divide-y divide-charcoal/15 text-xs">
            <div className="py-3.5 flex items-baseline justify-between gap-4">
              <dt className="text-[10px] tracking-[0.2em] uppercase text-muted">
                Check-In
              </dt>
              <dd className="text-charcoal font-medium">
                From {RESORT_IDENTITY.checkInTime}
              </dd>
            </div>
            <div className="py-3.5 flex items-baseline justify-between gap-4">
              <dt className="text-[10px] tracking-[0.2em] uppercase text-muted">
                Check-Out
              </dt>
              <dd className="text-charcoal font-medium">
                By {RESORT_IDENTITY.checkOutTime}
              </dd>
            </div>
            <div className="py-3.5 flex items-baseline justify-between gap-4">
              <dt className="text-[10px] tracking-[0.2em] uppercase text-muted">
                Quiet Hours
              </dt>
              <dd className="text-charcoal font-medium">10:00 PM – 7:00 AM</dd>
            </div>
            <div className="py-3.5 flex items-baseline justify-between gap-4">
              <dt className="text-[10px] tracking-[0.2em] uppercase text-muted">
                Smoking &amp; Drones
              </dt>
              <dd className="text-charcoal font-medium">
                Strictly Prohibited Indoors
              </dd>
            </div>
          </dl>
        </div>

        {/* Right Structured Property Rules Grid */}
        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {RESORT_POLICY_RULES.map((rule) => (
            <article
              key={rule.id}
              className="bg-ivory border border-sand p-6 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-baseline justify-between gap-4 border-b border-sand pb-4">
                  <span className="text-[10px] tracking-[0.22em] uppercase text-gold font-medium">
                    {rule.category}
                  </span>
                  <span className="text-[11px] tracking-[0.2em] text-muted">
                    {rule.number}
                  </span>
                </div>

                <h3 className="mt-4 font-serif text-2xl text-charcoal">
                  {rule.title}
                </h3>

                <ul className="mt-5 space-y-3 text-xs sm:text-[13px] leading-relaxed text-muted font-light">
                  {rule.details.map((detail) => (
                    <li key={detail} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="w-2.5 h-px bg-gold mt-2.5 shrink-0"
                      />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
