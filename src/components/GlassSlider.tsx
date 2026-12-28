"use client";

import { useSystem } from "@/lib/store";

/** macOS 27's Liquid Glass slider, shared by System Settings and Control Centre. */
export default function GlassSlider() {
  const glass = useSystem((s) => s.glass);
  const setGlass = useSystem((s) => s.setGlass);

  return (
    <label className="block">
      <span className="block text-[13px] font-medium text-[var(--text-hi)]">Liquid Glass</span>
      <input
        type="range"
        min={0}
        max={1}
        step={0.05}
        value={glass}
        onChange={(e) => setGlass(Number(e.target.value))}
        aria-valuetext={`${Math.round(glass * 100)}% tinted`}
        className="my-1.5 h-6 w-full cursor-pointer accent-[var(--accent)]"
      />
      <span className="flex justify-between text-[11.5px] text-[var(--text-mid)]">
        <span>Ultra-clear</span>
        <span>Fully tinted</span>
      </span>
    </label>
  );
}
