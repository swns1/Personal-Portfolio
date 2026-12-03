import {pageMetadata, origin} from "@/content/metadata";
export const metadata = pageMetadata("Sean Wesley Salapare · OJT portfolio","IT student seeking a 500-hour internship in data analytics, AI/ML or software engineering in January 2027.","/","home");
import { HomeSections } from "@/components/projects/home-sections";
import { Download, MapPin } from "lucide-react";
import { ActionLink } from "@/components/ui/action-link";
import { DisciplineNetwork } from "@/components/interactive/network";
import { profile } from "@/content/profile";

export default function Home() {
  return (
    <div className="wrap"><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@type":"Person",name:profile.name,url:origin,sameAs:[profile.github,profile.linkedin]})}}/>
      <div className="hero">
        <div>
          <p className="availability"><span aria-hidden />{profile.seeking} · {profile.start}</p>
          <h1>Sean Wesley<br />Salapare<span className="period" aria-hidden>.</span></h1>
          <p className="intro">{profile.introduction}</p>
          <div className="flex flex-wrap gap-3">
            <ActionLink href="#projects">Explore My Work</ActionLink>
            <ActionLink href={profile.resume} download variant="secondary"><Download size={17} aria-hidden /> Résumé</ActionLink>
          </div>
        </div>
        <DisciplineNetwork />
      </div>
      <ul className="facts">
        <li><MapPin size={15} aria-hidden /> {profile.location}</li>
        <li>{profile.hours} training hours</li>
        <li>{profile.arrangement}</li>
      </ul>
      <HomeSections />
    </div>
  );
}
