import type { Metadata } from "next";
import Link from "next/link";
import ResumeSheet from "@/components/ResumeSheet";
import { profile, resumeFile } from "@/content/profile";

export const metadata: Metadata = {
  title: `Résumé — ${profile.name}`,
  description: profile.tagline,
  alternates: { canonical: "/resume" },
};

/** The CV on its own: a link to send a recruiter, and the source of the PDF. */
export default function ResumePage() {
  return (
    <main className="h-[100dvh] overflow-y-auto bg-[#e6e8ec] print:h-auto print:overflow-visible print:bg-white">
      <nav className="no-print mx-auto flex max-w-[720px] items-center justify-between gap-3 px-4 py-3 text-[13.5px]">
        <Link href="/" className="rounded-lg px-3 py-2.5 font-medium text-[#1f2937] hover:bg-black/5">
          ← Portfolio
        </Link>
        <a href={resumeFile} download className="rounded-lg bg-[#1d4ed8] px-4 py-2.5 font-medium text-white hover:bg-[#1e40af]">
          Download PDF
        </a>
      </nav>
      <div data-print-sheet className="mx-auto mb-8 max-w-[720px] bg-white p-6 text-[#16181d] shadow-xl sm:p-10">
        <ResumeSheet />
      </div>
    </main>
  );
}
