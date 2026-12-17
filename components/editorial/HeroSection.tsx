"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { HERO_SLIDES } from "@/lib/data/dev-resort-data";

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const copyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);
    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;
    const interval = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(interval);
  }, [isPaused, prefersReducedMotion]);

  // Subtle non-blocking entrance reveal when slide changes
  useEffect(() => {
    if (prefersReducedMotion || !copyRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-reveal-item",
        { y: 14, opacity: 0.25 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: "power2.out",
          clearProps: "transform",
        }
      );
    }, copyRef);
    return () => ctx.revert();
  }, [activeIndex, prefersReducedMotion]);

  const currentSlide = HERO_SLIDES[activeIndex];
  const eyebrowText = currentSlide.eyebrow;

  const goToPrevious = () => {
    setActiveIndex((prev) =>
      prev === 0 ? HERO_SLIDES.length - 1 : prev - 1
    );
  };

  const goToNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section
      id="home"
      aria-label="Gomugam Retreat Showcase"
      className="relative w-full h-[78vh] min-h-[540px] lg:h-[85vh] lg:min-h-[640px] lg:max-h-[900px] overflow-hidden bg-charcoal"
    >
      {/* Background Slides */}
      {HERO_SLIDES.map((slide, idx) => {
        const isActive = idx === activeIndex;
        return (
          <div
            key={slide.id}
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
              isActive ? "opacity-100 z-0" : "opacity-0 z-0 pointer-events-none"
            }`}
          >
            <Image
              src={slide.image}
              alt={slide.alt}
              fill
              priority={idx === 0}
              sizes="100vw"
              className={`hero-image object-cover ${slide.focalClass ?? "object-center"} ${
                !prefersReducedMotion && isActive
                  ? "scale-[1.03] transition-transform duration-[7000ms] ease-out"
                  : "scale-100"
              }`}
            />
          </div>
        );
      })}

      {/* Restrained Photographic Contrast Scrims (no colourful gradients) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 bg-gradient-to-r from-charcoal/70 via-charcoal/35 to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-44 z-10 bg-gradient-to-t from-charcoal/55 to-transparent"
      />

      {/* Editorial Left-Aligned Copy (inspired by reference screenshot) */}
      <div className="relative z-20 h-full max-w-[1440px] mx-auto px-6 sm:px-10 xl:px-16 flex flex-col justify-center pt-24 sm:pt-28 lg:pt-32 pb-20 sm:pb-24 lg:pb-16">
        <div ref={copyRef} className="max-w-[540px] text-ivory">
          <p className="hero-reveal-item text-eyebrow text-ivory/85 mb-4">
            {eyebrowText}
          </p>
          <h1 className="hero-reveal-item text-editorial-hero uppercase font-normal text-ivory">
            {currentSlide.headline}
          </h1>
          <p className="hero-reveal-item mt-5 text-sm sm:text-[15px] leading-relaxed text-ivory/90 max-w-[440px] font-light">
            {currentSlide.description}
          </p>
        </div>
      </div>

      {/* Bottom Centered Carousel Indicators & Accessible Controls */}
      <div className="absolute bottom-16 sm:bottom-18 lg:bottom-20 inset-x-0 z-20 flex items-center justify-center gap-4 px-4">
        <button
          type="button"
          onClick={goToPrevious}
          aria-label="Previous hero photograph"
          className="p-1.5 text-ivory/75 hover:text-ivory transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" aria-hidden="true" />
        </button>

        <div
          role="tablist"
          aria-label="Hero showcase slides"
          className="flex items-center gap-2.5"
        >
          {HERO_SLIDES.map((slide, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-label={`View slide ${idx + 1}: ${slide.headline}`}
                onClick={() => setActiveIndex(idx)}
                className={`w-2.5 h-2.5 rounded-full border transition-all duration-300 cursor-pointer ${
                  isSelected
                    ? "bg-ivory border-ivory scale-110"
                    : "bg-transparent border-ivory/75 hover:border-ivory"
                }`}
              />
            );
          })}
        </div>

        <button
          type="button"
          onClick={goToNext}
          aria-label="Next hero photograph"
          className="p-1.5 text-ivory/75 hover:text-ivory transition-colors cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => setIsPaused((prev) => !prev)}
          aria-label={isPaused ? "Resume slideshow" : "Pause slideshow"}
          aria-pressed={isPaused}
          className="ml-1 p-1.5 text-ivory/75 hover:text-ivory transition-colors border border-ivory/30 cursor-pointer"
          title={isPaused ? "Play slideshow" : "Pause slideshow"}
        >
          {isPaused ? (
            <Play className="w-3 h-3" aria-hidden="true" />
          ) : (
            <Pause className="w-3 h-3" aria-hidden="true" />
          )}
        </button>
      </div>
    </section>
  );
}
