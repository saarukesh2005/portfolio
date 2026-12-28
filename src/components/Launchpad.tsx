"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { APPS } from "@/lib/apps";
import { useSystem, useWindows } from "@/lib/store";
import { Glyph } from "@/components/Icons";

/** The macOS 27 "Apps" view: one glass panel over the desktop. */
export default function Launchpad() {
  const open = useSystem((s) => s.launchpad);
  const setOpen = useSystem((s) => s.setLaunchpad);
  const openApp = useWindows((s) => s.open);
  const [q, setQ] = useState("");

  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => setQ(""), 30);
    return () => clearTimeout(t);
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "F4") {
        e.preventDefault();
        setOpen(!useSystem.getState().launchpad);
      }
      if (e.key === "Escape" && useSystem.getState().launchpad) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setOpen]);

  const needle = q.toLowerCase().trim();
  const shown = APPS.filter(
    (a) => !needle || a.name.toLowerCase().includes(needle) || a.keywords.some((k) => k.includes(needle))
  );

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[9200] flex items-start justify-center bg-black/25 px-3 pb-[112px] pt-[44px] sm:items-center"
        >
          <motion.div
            initial={{ scale: 1.06, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 1.06, opacity: 0 }}
            transition={{ type: "spring", stiffness: 420, damping: 34 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-label="Apps"
            className="liquid-glass mac-scroll flex max-h-full w-full max-w-[760px] flex-col items-center overflow-y-auto rounded-[30px] border border-[var(--glass-stroke)] p-5 sm:p-7"
            style={{ background: "var(--glass-deep)" }}
          >
            <div className="mb-7 flex w-full items-center gap-2.5 rounded-full bg-[var(--fill-2)] px-4 py-2.5">
              <span className="text-[var(--text-mid)]">{Glyph.search}</span>
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                autoFocus={typeof window !== "undefined" && window.innerWidth >= 760}
                placeholder="Search apps"
                aria-label="Search apps"
                className="w-full bg-transparent text-[15px] text-[var(--text-hi)] outline-none placeholder:text-[var(--text-lo)]"
              />
            </div>

            <div className="grid w-full grid-cols-4 gap-x-4 gap-y-7 sm:grid-cols-6">
              {shown.map((app, i) => (
                <motion.button
                  key={app.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: Math.min(i * 0.018, 0.25) }}
                  onClick={() => {
                    setOpen(false);
                    if (app.href) window.open(app.href, "_blank", "noopener,noreferrer");
                    else openApp(app.id, { size: app.size });
                  }}
                  className="group flex flex-col items-center gap-2"
                >
                  <span className="h-[62px] w-[62px] transition-transform duration-150 group-hover:scale-[1.09]">
                    {app.icon}
                  </span>
                  <span className="text-center text-[12px] leading-tight text-[var(--text-hi)]">
                    {app.name}
                  </span>
                </motion.button>
              ))}
            </div>

            {shown.length === 0 && (
              <p className="mt-10 text-[13.5px] text-[var(--text-mid)]">No apps match “{q}”.</p>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
