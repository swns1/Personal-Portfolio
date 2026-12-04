import Image from "next/image";
import Link from "next/link";
import { projects } from "@/content/projects";
import { disciplines, supportingSkills } from "@/content/disciplines";
import { profile } from "@/content/profile";
import { ProofSheet, RecordPlayer } from "@/components/interactive/editorial";
import { ServiceExplorer } from "@/components/interactive/slis";

const logos = { analytics: "python", ai: "scikitlearn", engineering: "react" };
export function HomeSections() {
  return (
    <>
      <section id="projects" aria-label="Selected projects" tabIndex={-1}>
        <article id="ash">
          <div className="ashheading">
            <h2>Ash</h2>
            <span>
              Individual Windows project
              <br />
              AI-assisted development
            </span>
            <Link prefetch={false} href="/projects/ash/">
              Ash case study ↗
            </Link>
          </div>
          <RecordPlayer />
          <div className="liner">
            <div>
              <span>Parsed agreement</span>
              <strong>86 → 94%</strong>
              <meter
                aria-label="Agreement with hints"
                min="0"
                max="100"
                value="94"
              />
            </div>
            <div>
              <span>Word error rate</span>
              <strong>12.6 → 5.7%</strong>
              <meter
                aria-label="Word error rate with hints"
                min="0"
                max="100"
                value="5.7"
              />
            </div>
            <p>
              Vocabulary hints, measured on 50 commands from one speaker.
              Agreement counts parsed intent and target. Successful execution
              was outside the study.
            </p>
          </div>
        </article>
        <article id="slis">
          <div className="slishead">
            <h2>SLIS</h2>
            <div>
              <p>From application to adviser review.</p>
              <small>{projects.slis.role}</small>
            </div>
          </div>
          <ProofSheet />
          <div className="notes">
            <details>
              <summary>Service architecture</summary>
              <ServiceExplorer />
            </details>
            <details>
              <summary>Analytics &amp; attribution</summary>
              <p>
                {projects.slis.achievement} {projects.slis.scope}
              </p>
              <Link prefetch={false} href="/projects/slis/#contributions">
                Personal contributions ↗
              </Link>
            </details>
            <Link prefetch={false} href="/projects/slis/">
              SLIS case study ↗
            </Link>
          </div>
        </article>
      </section>
      <section className="practice" id="skills" tabIndex={-1}>
        <h2>Ways of working</h2>
        <div className="technology-marquee" aria-hidden="true">
          <div>{[0, 1].map(copy => <span key={copy}>{disciplines.map(field =>
            <b key={field.id}>{field.skills.slice(0, 2).join(" / ")}</b>)}</span>)}</div>
        </div>
        <div className="skill-grid">
          {disciplines.map((field) => (
            <article id={"skills-" + field.id} key={field.id} tabIndex={-1}>
              <details>
                <summary>
                  <Image
                    alt=""
                    width={36}
                    height={36}
                    src={"/images/editorial/logos/" + logos[field.id] + ".svg"}
                  />
                  <span>
                    {field.name}
                    <small>{field.skills.slice(0, 3).join(" · ")}</small>
                  </span>
                </summary>
                <div>
                  <p>{field.skills.join(" · ")}</p>
                  <Link prefetch={false} href={"/projects/ash/#" + field.id}>
                    Ash / {field.ash} ↗
                  </Link>
                  <Link prefetch={false} href={"/projects/slis/#" + field.id}>
                    SLIS / {field.slis} ↗
                  </Link>
                </div>
              </details>
            </article>
          ))}
        </div>
        <p className="support">
          Supporting DevOps and testing · {supportingSkills.skills.join(" · ")}
        </p>
      </section>
      <section id="about" className="folio-about" tabIndex={-1}>
        <div
          className="board-print"
          role="img"
          aria-label="Detail of the blue circuit study from the portfolio cover"
        />
        <div className="bio">
          <h2>Based in Batangas.</h2>
          <p>
            {profile.degree}
            <br />
            {profile.university} · 2023–present
          </p>
          <p>
            Visual Media Officer, Tech Innovators Society · AY 2025–26.
            Conference volunteer for BITCON, DATABIZ, BITS and ConvergeIT.
          </p>
        </div>
      </section>
    </>
  );
}
