"use client";

import { KG_PRESETS, MIN_KG } from "@/lib/constants";
import { clampKg, cn, formatKg } from "@/lib/utils";

interface QuantitySelectorProps {
  value: number;
  onChange: (kg: number) => void;
  max?: number;
  compact?: boolean;
}

export function QuantitySelector({
  value,
  onChange,
  max,
  compact,
}: QuantitySelectorProps) {
  const set = (next: number) => {
    let kg = clampKg(next);
    if (max) kg = Math.min(kg, max);
    onChange(kg);
  };

  return (
    <div className={cn("space-y-3", compact && "space-y-2")}>
      <div className="flex flex-wrap gap-2">
        {KG_PRESETS.map((preset) => (
          <button
            key={preset}
            type="button"
            onClick={() => set(preset)}
            className={cn(
              "rounded-full border px-3 py-1.5 text-xs tracking-[0.14em] uppercase transition",
              value === preset
                ? "border-ink bg-ink text-cream"
                : "border-rose-soft/70 bg-white text-ink hover:border-rose"
            )}
          >
            {formatKg(preset)}
          </button>
        ))}
      </div>
      <div className="flex items-center gap-2">
        <button
          type="button"
          aria-label="Decrease kilograms"
          onClick={() => set(value - 0.5)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-rose-soft bg-white text-lg text-ink hover:bg-blush"
        >
          −
        </button>
        <input
          type="number"
          min={MIN_KG}
          max={max}
          step={0.5}
          value={value}
          onChange={(e) => set(parseFloat(e.target.value))}
          className="h-10 w-28 rounded-full border border-rose-soft bg-white text-center text-sm tracking-wide outline-none focus:border-gold"
        />
        <button
          type="button"
          aria-label="Increase kilograms"
          onClick={() => set(value + 0.5)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-rose-soft bg-white text-lg text-ink hover:bg-blush"
        >
          +
        </button>
        <span className="text-xs uppercase tracking-[0.16em] text-muted">
          Custom kg
        </span>
      </div>
      <p className="text-xs text-muted">Minimum order {formatKg(MIN_KG)}.</p>
    </div>
  );
}
