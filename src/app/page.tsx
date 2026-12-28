import Desktop from "@/components/Desktop";
import ResumeSheet from "@/components/ResumeSheet";
import { siteUrl } from "@/lib/site";
import { profile, projects, certifications, experience, education } from "@/content/profile";
import { publishedResearch } from "@/content/research";

/**
 * The desktop is a client-side canvas, so the real content also ships as
 * plain markup for crawlers and for anyone browsing without JavaScript.
 */
function SeoContent() {
  return (
    <div className="sr-only" data-print-hide>
      <h1>
        {profile.name} — {profile.role}
      </h1>
      <p>{profile.tagline}</p>
      {profile.bio.map((b, i) => (
        <p key={i}>{b}</p>
      ))}
      <h2>Projects</h2>
      <ul>
        {projects.map((p) => (
          <li key={p.id}>
            <h3>{p.name}</h3>
            <p>{p.blurb}</p>
            <p>{p.tags.join(", ")}</p>
          </li>
        ))}
      </ul>
      <h2>Education</h2>
      <ul>
        {education.map((e) => (
          <li key={e.degree}>
            <h3>
              {e.degree} — {e.school} ({e.period})
            </h3>
            {e.detail && <p>{e.detail}</p>}
          </li>
        ))}
      </ul>
      <h2>Certifications</h2>
      <ul>
        {certifications.map((c) => (
          <li key={c.name}>
            {c.name} — {c.issuer} ({c.status})
          </li>
        ))}
      </ul>
      <h2>Experience</h2>
      <ul>
        {experience.map((j) => (
          <li key={j.role + j.company}>
            <h3>
              {j.role} — {j.company} ({j.period})
            </h3>
            <ul>
              {j.points.map((pt, i) => (
                <li key={i}>{pt}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
      <h2>Research</h2>
      <ul>
        {publishedResearch().map((n) => (
          <li key={n.slug}>
            <h3>{n.title}</h3>
            <p>{n.summary}</p>
          </li>
        ))}
      </ul>
      <h2>Contact</h2>
      <p>
        <a href={`mailto:${profile.email}`}>{profile.email}</a>
      </p>
      <ul>
        {profile.socials.map((s) => (
          <li key={s.label}>
            <a href={s.url}>{s.label}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  description: profile.tagline,
  url: siteUrl,
  email: `mailto:${profile.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Chennai", addressCountry: "IN" },
  sameAs: profile.socials.filter((s) => s.icon !== "mail").map((s) => s.url),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
      />
      <SeoContent />
      <Desktop />
      {/* ⌘P prints this copy: the desktop is hidden in print, and anything
          inside it — the Résumé window included — is hidden along with it */}
      <div data-print-sheet className="hidden">
        <ResumeSheet />
      </div>
    </>
  );
}
