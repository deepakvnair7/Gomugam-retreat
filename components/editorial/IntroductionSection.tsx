import React from "react";

export function IntroductionSection() {
  return (
    <section
      id="about"
      aria-labelledby="intro-heading"
      className="pt-20 pb-24 lg:pt-28 lg:pb-32 px-6 sm:px-10 bg-ivory scroll-mt-24"
    >
      <div className="max-w-[780px] mx-auto text-center">
        <p className="text-eyebrow text-gold mb-4">
          About Gomugam Retreat · The Spirit of the Veranda
        </p>
        <h2
          id="intro-heading"
          className="text-editorial-h2 uppercase text-charcoal font-normal"
        >
          A Sanctuary of Still Water &amp; Timeless Craft
        </h2>

        <div
          aria-hidden="true"
          className="w-12 h-px bg-gold mx-auto my-8"
        />

        <div className="space-y-5 text-[15px] sm:text-base leading-[1.85] text-muted font-light">
          <p>
            In traditional Kerala architecture, Gomugam Retreat is the
            shaded front veranda where a household welcomes travellers out of
            the monsoon sun and into unhurried conversation. Set across
            fourteen quiet acres on Kumarakom&apos;s western peninsula,
            Gomugam Retreat extends that threshold to the edge of Lake
            Vembanad.
          </p>
          <p>
            Hand-dressed laterite stone, reclaimed Burma teak, and deep
            terracotta eaves shape eighteen private suites and courtyard
            residences—crafted with restraint so the palms, bird-filled
            canals, and changing coastal light remain the sanctuary&apos;s true
            centrepiece.
          </p>
        </div>
      </div>

      {/* Architectural Estate Summary Strip */}
      <div className="max-w-[980px] mx-auto mt-16 pt-10 border-t border-sand grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
        <div>
          <p className="font-serif text-3xl text-charcoal">18</p>
          <p className="text-eyebrow text-muted mt-2">
            Private Suites &amp; Residences
          </p>
        </div>
        <div className="sm:border-x sm:border-sand sm:px-6">
          <p className="font-serif text-3xl text-charcoal">14 Acres</p>
          <p className="text-eyebrow text-muted mt-2">
            Peninsular Spice &amp; Lagoon Canopy
          </p>
        </div>
        <div>
          <p className="font-serif text-3xl text-charcoal">Vembanad</p>
          <p className="text-eyebrow text-muted mt-2">
            Kumarakom Backwaters · Kerala
          </p>
        </div>
      </div>
    </section>
  );
}
