"use client";

import { useState } from "react";
import ResumeSheet from "@/components/ResumeSheet";
import { resumeFile } from "@/content/profile";

export default function ResumeApp() {
  const [zoom, setZoom] = useState(1);

  return (
    <div className="flex h-full flex-col">
      {/* Preview-style toolbar */}
      <div
        className="flex shrink-0 items-center gap-2 border-b border-[var(--glass-stroke)] px-3 py-2"
        style={{ background: "var(--win-chrome)" }}
      >
        {/* phones pinch to zoom, and have no room for this */}
        <div className="hidden shrink-0 items-center sm:flex overflow-hidden rounded-md border border-[var(--glass-stroke)]">
          <button onClick={() => setZoom((z) => Math.max(0.7, +(z - 0.1).toFixed(2)))} className="px-2.5 py-1 text-[13px] text-mid hover:bg-[var(--fill-2)]" aria-label="Zoom out">−</button>
          <span className="w-[46px] border-x border-[var(--glass-stroke)] py-1 text-center font-mono text-[11px] text-mid">{Math.round(zoom * 100)}%</span>
          <button onClick={() => setZoom((z) => Math.min(1.4, +(z + 0.1).toFixed(2)))} className="px-2.5 py-1 text-[13px] text-mid hover:bg-[var(--fill-2)]" aria-label="Zoom in">+</button>
        </div>
        <span className="truncate font-mono text-[11.5px] text-lo">
          {resumeFile.replace(/^\//, "")}
        </span>
        <a
          href="/resume"
          target="_blank"
          rel="noopener"
          className="ml-auto shrink-0 rounded-md px-2.5 py-1.5 text-[12.5px] text-mid transition-colors hover:bg-[var(--fill-2)]"
        >
          Open page
        </a>
        <a
          href={resumeFile}
          download
          className="shrink-0 rounded-md bg-[var(--accent)] px-3 py-1.5 text-[12.5px] font-medium text-white transition-opacity hover:opacity-88"
        >
          Download {resumeFile.split(".").pop()?.toUpperCase()}
        </a>
      </div>

      {/* paper */}
      <div className="mac-scroll flex-1 overflow-auto bg-black/25 p-5">
        <div
          className="mx-auto w-[640px] max-w-full origin-top rounded-sm bg-white p-10 text-[#16181d] shadow-2xl"
          style={{ transform: `scale(${zoom})`, transformOrigin: "top center" }}
        >
          <ResumeSheet />
        </div>
      </div>
    </div>
  );
}
