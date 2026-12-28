import {
  profile,
  skills,
  certifications,
  projects,
  experience,
  education,
  volunteering,
  languages,
} from "@/content/profile";

/** The one written up in full; the rest get a line each, so the CV stays short. */
const KEY_PROJECT_ID = "bdl-financial-analysis";
const featured = projects.filter((p) => p.id === KEY_PROJECT_ID);
const others = projects.filter((p) => p.id !== KEY_PROJECT_ID);

/**
 * The résumé itself, without any window around it. Shared by the Résumé app,
 * the /resume page and the print copy, so the three cannot drift apart.
 */
export default function ResumeSheet() {
  return (
    <>
      <header className="border-b-2 border-[#16181d] pb-3">
        <h1 className="text-[27px] font-bold leading-tight tracking-[-0.02em]">{profile.name}</h1>
        <p className="mt-0.5 text-[13.5px] font-medium text-[#4a5160]">{profile.role}</p>
        <p className="mt-2 text-[11.5px] text-[#5a6272]">
          {[
            profile.location,
            profile.phone,
            profile.email,
            ...profile.socials
              .filter((s) => s.icon !== "mail")
              .map((s) => s.url.replace(/^https?:\/\/(www\.)?/, "")),
          ]
            .filter(Boolean)
            .join(" · ")}
        </p>
      </header>

      <Section title="Professional Summary">
        <p className="text-[12.5px] leading-[1.65] text-[#333a46]">
          {profile.bio.join(" ")}
        </p>
      </Section>

      <Section title="Education">
        {education.map((e) => (
          <div key={e.degree} className="mb-2.5 last:mb-0">
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="text-[13px] font-bold">{e.degree}</h3>
              <span className="shrink-0 text-[11px] text-[#5a6272]">{e.period}</span>
            </div>
            <p className="text-[12.5px] text-[#333a46]">
              {e.school}
              {e.detail ? ` · ${e.detail}` : ""}
            </p>
          </div>
        ))}
      </Section>

      <Section title="Certifications">
        <ul className="space-y-1 pl-4">
          {certifications.map((c) => (
            <li key={c.name} className="list-disc text-[12.5px] leading-[1.6] text-[#333a46]">
              <span className="font-bold">{c.name}</span> ({c.issuer})
              {c.period ? ` — ${c.period}` : ""} · {c.status}
              {c.detail ? ` — ${c.detail}` : ""}
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Key Project">
        {featured.map((pr) => (
          <div key={pr.id} className="mb-3 last:mb-0">
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="text-[13px] font-bold">{pr.name}</h3>
              <span className="shrink-0 text-[11px] text-[#5a6272]">{pr.year}</span>
            </div>
            <ul className="mt-1 space-y-1 pl-4">
              {pr.description.map((d, i) => (
                <li key={i} className="list-disc text-[12.5px] leading-[1.6] text-[#333a46]">
                  {d}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Section>

      <Section title="Other Projects">
        <ul className="space-y-1 pl-4">
          {others.map((pr) => (
            <li key={pr.id} className="list-disc text-[12.5px] leading-[1.6] text-[#333a46]">
              <span className="font-bold">{pr.name}</span> — {pr.blurb}
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Professional Experience">
        <div className="space-y-4">
          {experience.map((j) => (
            <div key={j.role + j.company}>
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="text-[13px] font-bold">
                  {j.role} <span className="font-normal text-[#5a6272]">· {j.company}</span>
                </h3>
                <span className="shrink-0 text-[11px] text-[#5a6272]">{j.period}</span>
              </div>
              <ul className="mt-1 space-y-1 pl-4">
                {j.points.map((pt, i) => (
                  <li key={i} className="list-disc text-[12.5px] leading-[1.6] text-[#333a46]">
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Skills">
        <div className="space-y-1.5">
          {[...new Set(skills.map((sk) => sk.group))].map((g) => (
            <p key={g} className="text-[12.5px] text-[#333a46]">
              <span className="font-bold">{g}: </span>
              {skills.filter((sk) => sk.group === g).map((sk) => sk.name).join(" • ")}
            </p>
          ))}
        </div>
      </Section>

      <Section title="Volunteering & Languages">
        <ul className="space-y-1 pl-4">
          {volunteering.map((v) => (
            <li key={v.org} className="list-disc text-[12.5px] leading-[1.6] text-[#333a46]">
              <span className="font-bold">{v.org}</span>
              {v.period ? ` | ${v.period}` : ""} — {v.detail}
            </li>
          ))}
        </ul>
        <p className="mt-1.5 text-[12.5px] text-[#333a46]">
          <span className="font-bold">Languages: </span>
          {languages.join(" • ")}
        </p>
      </Section>
    </>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-5">
      <h2 className="mb-2 text-[11px] font-bold uppercase tracking-[0.13em] text-[#5a6272]">{title}</h2>
      {children}
    </section>
  );
}
