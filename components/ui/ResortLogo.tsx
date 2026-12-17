import React from "react";

interface ResortLogoProps {
  variant?: "light" | "dark";
  compact?: boolean;
}

export function ResortLogo({ variant = "dark", compact = false }: ResortLogoProps) {
  const textColor = variant === "light" ? "text-ivory" : "text-charcoal";
  const subColor = variant === "light" ? "text-ivory/80" : "text-muted";
  const strokeColor = variant === "light" ? "#F7F5EF" : "#181A18";

  return (
    <span className={`inline-flex flex-col items-center select-none ${textColor}`}>
      {/* Minimal architectural Kerala Gomugam Retreat gable line emblem */}
      {!compact && (
        <svg
          width="34"
          height="14"
          viewBox="0 0 34 14"
          fill="none"
          aria-hidden="true"
          className="mb-1 opacity-85"
        >
          <path
            d="M2 12L17 2L32 12"
            stroke={strokeColor}
            strokeWidth="1.15"
            strokeLinecap="square"
          />
          <path
            d="M9 12H25"
            stroke="#AD9060"
            strokeWidth="1"
            strokeLinecap="square"
          />
        </svg>
      )}
      <span
        className={`font-serif tracking-[0.22em] uppercase leading-none ${
          compact ? "text-base sm:text-lg" : "text-xl sm:text-2xl"
        }`}
      >
        Gomugam Retreat
      </span>
      <span
        className={`font-sans text-[9px] sm:text-[10px] tracking-[0.34em] uppercase mt-1 leading-none ${subColor}`}
      >
        Retreat · Kerala
      </span>
    </span>
  );
}
