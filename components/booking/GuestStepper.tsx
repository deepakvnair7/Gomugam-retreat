"use client";

import React from "react";
import { Minus, Plus } from "lucide-react";

interface GuestStepperProps {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (nextValue: number) => void;
  helperText?: string;
}

export function GuestStepper({
  id,
  label,
  value,
  min,
  max,
  onChange,
  helperText,
}: GuestStepperProps) {
  return (
    <div className="flex flex-col justify-between">
      <div className="flex items-baseline justify-between gap-2 mb-2.5">
        <label
          htmlFor={id}
          className="text-[11px] font-medium tracking-[0.22em] uppercase text-charcoal"
        >
          {label}
        </label>
        {helperText && (
          <span className="text-[10px] tracking-[0.08em] text-muted">
            {helperText}
          </span>
        )}
      </div>

      <div className="flex items-center gap-3" id={id}>
        <button
          type="button"
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={value <= min}
          aria-label={`Decrease ${label.toLowerCase()}`}
          className="w-9 h-9 border border-charcoal/35 flex items-center justify-center text-charcoal hover:border-charcoal hover:bg-ivory disabled:opacity-35 disabled:hover:bg-transparent transition-colors cursor-pointer disabled:cursor-not-allowed"
        >
          <Minus className="w-3.5 h-3.5" aria-hidden="true" />
        </button>

        <span
          aria-live="polite"
          className="w-7 text-center font-sans text-sm font-medium text-charcoal tabular-nums"
        >
          {value}
        </span>

        <button
          type="button"
          onClick={() => onChange(Math.min(max, value + 1))}
          disabled={value >= max}
          aria-label={`Increase ${label.toLowerCase()}`}
          className="w-9 h-9 border border-charcoal/35 flex items-center justify-center text-charcoal hover:border-charcoal hover:bg-ivory disabled:opacity-35 disabled:hover:bg-transparent transition-colors cursor-pointer disabled:cursor-not-allowed"
        >
          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
