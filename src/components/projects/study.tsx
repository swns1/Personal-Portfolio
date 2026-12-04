import Image from "next/image";
import { slisMedia } from "@/content/slis-media";
import Link from "next/link";
import type { ReactNode } from "react";
import { projects } from "@/content/projects";

const chapterLinks = {
  ash: [
    ["engineering", "Architecture"],
    ["ai", "Wake word"],
    ["analytics", "Speech study"],
    ["privacy", "Privacy"],
    ["testing", "Testing and limitations"],
  ],
  slis: [
    ["engineering", "Architecture"],
    ["forms", "Applicant portal and forms"],
    ["ai", "Learner groups"],
    ["analytics", "Year comparison"],
    ["contributions", "My contributions"],
    ["verification", "Verification and limitations"],
  ],
};

export function Study({
  project,
  intro,
  children,
}: {
  project: keyof typeof projects;
  intro: string;
  children: ReactNode;
}) {
  const other = project === "ash" ? "slis" : "ash";
  return (
    <article className={`wrap study study-${project}`}>
      <header className="study-intro">
        <Link prefetch={false} href="/#projects">
          Selected projects
        </Link>
        <p className="eyebrow">{projects[project].role}</p>
        <h1>
          {projects[project].name}
          <span className="period">.</span>
        </h1>
        <p className="intro">{intro}</p>
        <figure className="study-cover">
          {project === "slis" ? (
            <Image
              src={slisMedia.dashboard.src}
              alt={slisMedia.dashboard.alt}
              width={slisMedia.dashboard.width}
              height={slisMedia.dashboard.height}
              loading="eager"
            />
          ) : (
            <Image
              src="/images/editorial/polar.svg"
              alt=""
              width={200}
              height={200}
            />
          )}
          <figcaption>
            {project === "slis"
              ? "Administrative dashboard - demonstration data"
              : "Ash - illustrated signal study"}
          </figcaption>
        </figure>
      </header>
      <nav className="chapters" aria-label="Study chapters">
        {chapterLinks[project].map(([id, label]) => (
          <a key={id} href={"#" + id}>
            {label}
          </a>
        ))}
      </nav>
      {children}
      <nav className="study-end" aria-label="More work">
        <Link prefetch={false} href="/#projects">
          All projects
        </Link>
        <Link prefetch={false} href={`/projects/${other}/`}>
          Explore {projects[other].name}
        </Link>
      </nav>
    </article>
  );
}
export function Chapter({
  id,
  title,
  children,
}: {
  id?: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="chapter">
      <h2>{title}</h2>
      <div className="chapter-body">{children}</div>
    </section>
  );
}
