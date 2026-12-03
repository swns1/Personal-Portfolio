import Link from "next/link";
import { projects } from "@/content/projects";
import { disciplines, supportingSkills } from "@/content/disciplines";
import { profile } from "@/content/profile";
import { CommandFigure, DashboardFigure } from "./figures";

export function HomeSections() {
  return <>
    <section className="home-section" id="projects" tabIndex={-1}><h2>Selected projects.</h2>
      {(["ash","slis"] as const).map(id => { const project = projects[id]; return <article className="showcase" key={id}>
        {id === "ash" ? <CommandFigure /> : <DashboardFigure />}
        <div><p className="eyebrow">{project.role}</p><h3>{project.name}</h3><strong>{id==="ash"?"A voice interface for Windows":"From intake to adviser review"}</strong>
          <p>{id === "ash" ? "Voice and typed requests share one Windows command engine with local speech recognition." : "One school operations prototype connects admissions, academics and billing."}</p>
          <p className="achievement">{project.achievement}</p><p>{project.scope}</p><p className="tech">{id === "ash" ? "Python · PySide6 · Whisper · Ollama" : "React · Django REST Framework · PostgreSQL"}</p>
          <Link prefetch={false} className="study-action" href={`/projects/${id}/`}>Explore {project.name}</Link></div></article>; })}
    </section>
    <section id="skills" className="home-section" tabIndex={-1}><h2>Technical skills.</h2><div className="skill-grid">
      {disciplines.map(field => <article tabIndex={-1} key={field.id} id={`skills-${field.id}`}><h3>{field.name}</h3><p>{field.skills.join(" · ")}</p>
        <Link prefetch={false} href={`/projects/ash/#${field.id}`}>Ash · {field.ash}</Link><Link prefetch={false} href={`/projects/slis/#${field.id}`}>SLIS · {field.slis}</Link></article>)}
      </div><div className="support"><h3>Supporting DevOps and Testing</h3><p>{supportingSkills.skills.join(" · ")}</p></div>
    </section>
    <section id="about" className="home-section" tabIndex={-1}><h2>About me.</h2><div className="about-grid"><div><p>I’m an IT student in Batangas with a Business Analytics focus. I enjoy tracing how a decision changes a system, from choosing a speech metric to checking a grade calculation.</p></div><div><h3>Education</h3><p>{profile.degree}<br/>{profile.university} · 2023–present</p><h3>Leadership and activities</h3><p>Visual Media Officer, Tech Innovators Society · AY 2025–26</p><p>Conference volunteer for BITCON, DATABIZ, BITS and ConvergeIT · 2025–26</p></div></div></section>
  </>;
}
