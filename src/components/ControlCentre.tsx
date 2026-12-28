"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { WALLPAPERS, useSystem, useWindows } from "@/lib/store";
import GlassSlider from "@/components/GlassSlider";
import { NowPlayingCard } from "@/components/NowPlaying";

const TILE = "liquid-glass rounded-[24px] border border-[var(--glass-stroke)] shadow-xl";
const GLASS = { background: "var(--glass-panel)" };

const icon = (d: string) => (
  <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d={d} />
  </svg>
);

const ICONS = {
  moon: icon("M20 14.2A8.2 8.2 0 0 1 9.8 4a8.2 8.2 0 1 0 10.2 10.2Z"),
  sun: icon("M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM12 2.8v1.8M12 19.4v1.8M2.8 12h1.8M19.4 12h1.8M5.5 5.5l1.3 1.3M17.2 17.2l1.3 1.3M18.5 5.5l-1.3 1.3M6.8 17.2l-1.3 1.3"),
  grid: icon("M5 5h4v4H5ZM15 5h4v4h-4ZM5 15h4v4H5ZM15 15h4v4h-4Z"),
  windows: icon("M4 5h9v7H4ZM11 15v4h9v-8h-4"),
  keyboard: icon("M3 7h18v10H3ZM7 10.5h.01M11 10.5h.01M15 10.5h.01M8.5 14h7"),
  sliders: icon("M4 8h9M17 8h3M4 16h3M11 16h9M15 6v4M9 14v4"),
};

/** macOS 27 Control Centre: separate glass tiles, with no slab behind them. */
export default function ControlCentre() {
  const open = useSystem((s) => s.controlCentre);
  const setOpen = useSystem((s) => s.setControlCentre);
  const appearance = useSystem((s) => s.appearance);
  const setAppearance = useSystem((s) => s.setAppearance);
  const wallpaperId = useSystem((s) => s.wallpaperId);
  const setWallpaper = useSystem((s) => s.setWallpaper);
  const setLaunchpad = useSystem((s) => s.setLaunchpad);
  const setMissionControl = useSystem((s) => s.setMissionControl);
  const setShortcuts = useSystem((s) => s.setShortcuts);
  const openApp = useWindows((s) => s.open);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const away = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (!ref.current?.contains(t) && !t.closest("[data-control-centre-trigger]")) setOpen(false);
    };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("mousedown", away);
    window.addEventListener("keydown", esc);
    return () => {
      window.removeEventListener("mousedown", away);
      window.removeEventListener("keydown", esc);
    };
  }, [open, setOpen]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: -8, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -8, scale: 0.97 }}
          transition={{ duration: 0.14 }}
          role="dialog"
          aria-label="Control Centre"
          className="fixed right-2 top-[36px] z-[9350] flex w-[300px] flex-col gap-2.5"
        >
          <NowPlayingCard />

          <div className={`${TILE} grid grid-cols-2 gap-1 p-1.5`} style={GLASS}>
            {(["dark", "light"] as const).map((m) => (
              <button
                key={m}
                onClick={() => setAppearance(m)}
                aria-pressed={appearance === m}
                className={`flex items-center gap-2.5 rounded-[18px] px-2.5 py-2 text-[13px] font-medium capitalize transition-colors ${
                  appearance === m ? "bg-[var(--fill-3)] text-[var(--text-hi)]" : "text-[var(--text-mid)] hover:bg-[var(--fill-1)]"
                }`}
              >
                <span
                  className={`grid h-8 w-8 place-items-center rounded-full ${
                    appearance === m ? "bg-[var(--accent)] text-white" : "bg-[var(--fill-2)]"
                  }`}
                >
                  {m === "dark" ? ICONS.moon : ICONS.sun}
                </span>
                {m}
              </button>
            ))}
          </div>

          <div className={`${TILE} px-4 py-3`} style={GLASS}>
            <GlassSlider />
          </div>

          <div className={`${TILE} p-3.5`} style={GLASS}>
            <p className="mb-2 text-[13px] font-medium text-[var(--text-hi)]">Wallpaper</p>
            <div className="grid grid-cols-6 gap-1.5">
              {WALLPAPERS.map((w) => (
                <button
                  key={w.id}
                  onClick={() => setWallpaper(w.id)}
                  title={w.name}
                  aria-label={`${w.name} wallpaper`}
                  aria-pressed={wallpaperId === w.id}
                  className={`h-9 rounded-[10px] border-2 transition-colors ${
                    wallpaperId === w.id ? "border-[var(--accent)]" : "border-transparent hover:border-[var(--glass-stroke)]"
                  }`}
                  style={{ backgroundImage: w.css, backgroundSize: "cover", backgroundPosition: "center" }}
                />
              ))}
            </div>
          </div>

          <div className="flex justify-between gap-2">
            {[
              { label: "Apps", icon: ICONS.grid, run: () => setLaunchpad(true), desktopOnly: false },
              { label: "Mission Control", icon: ICONS.windows, run: () => setMissionControl(true), desktopOnly: false },
              // a list of keyboard shortcuts is no use on a device without one
              { label: "Keyboard shortcuts", icon: ICONS.keyboard, run: () => setShortcuts(true), desktopOnly: true },
              { label: "System Settings", icon: ICONS.sliders, run: () => openApp("settings", { size: { w: 700, h: 520 } }), desktopOnly: false },
            ].map((b) => (
              <button
                key={b.label}
                title={b.label}
                aria-label={b.label}
                onClick={() => {
                  setOpen(false);
                  b.run();
                }}
                className={`liquid-glass h-[58px] w-[58px] place-items-center rounded-full border border-[var(--glass-stroke)] text-[var(--text-hi)] shadow-xl transition-transform hover:scale-105 ${
                  b.desktopOnly ? "hidden sm:grid" : "grid"
                }`}
                style={GLASS}
              >
                {b.icon}
              </button>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
