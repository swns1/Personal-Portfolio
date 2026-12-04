import { pageMetadata, origin } from "@/content/metadata";
import { profile } from "@/content/profile";
import { disciplines } from "@/content/disciplines";
import { ActionLink } from "@/components/ui/action-link";
import { CoverArtwork } from "@/components/interactive/editorial";
import { HomeSections } from "@/components/projects/home-sections";

export const metadata = pageMetadata(
  "Sean Wesley Salapare · OJT portfolio",
  "IT student seeking a 500-hour internship in data analytics, AI/ML or software engineering in January 2027.",
  "/",
  "home",
);
export default function Home() {
  return (
    <div className="press">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: profile.name,
            url: origin,
            sameAs: [profile.github, profile.linkedin],
          }),
        }}
      />
      <div className="mast">
        <h1>
          <span>Sean Wesley</span> Salapare<span aria-hidden>.</span>
        </h1>
        <p>
          I’m an IT student making sense of <em>data</em>, exploring intelligent
          systems, and building software people can use.
        </p>
      </div>
      <CoverArtwork />
      <section
        className="coverfoot"
        id="disciplines"
        aria-label="Discipline network"
      >
        <ul>
          {disciplines.map((field) => (
            <li key={field.id}>
              <a className="node-link" href={"#skills-" + field.id}>
                {field.short}
              </a>
            </li>
          ))}
        </ul>
        <a href="#projects">Explore selected work ↓</a>
      </section>
      <div className="internship">
        <strong>Open for internship</strong>
        <p>
          <span>500 training hours</span> from January 2027 ·{" "}
          {profile.arrangement} · {profile.location}
          <br />
          Open to related IT roles
        </p>
        <ActionLink href={profile.resume} download variant="secondary">
          Résumé
        </ActionLink>
      </div>
      <HomeSections />
    </div>
  );
}
