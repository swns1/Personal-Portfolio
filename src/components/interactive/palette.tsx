"use client";
import { Search } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { navigation, profile } from "@/content/profile";
import { disciplines } from "@/content/disciplines";

const entries = [...navigation,
  ...disciplines.map(d => ({ label: d.name + " · " + d.skills.join(", "), href: "/#skills-" + d.id })),
  {label:"Ash case study",href:"/projects/ash/"},{label:"SLIS case study",href:"/projects/slis/"},
  {label:"Download résumé",href:profile.resume},{label:"Email Sean",href:"mailto:"+profile.email},
  {label:"GitHub",href:profile.github},{label:"LinkedIn",href:profile.linkedin}];

export function Palette() {
  const modal = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const [query,setQuery] = useState("");
  function open() {
    if (document.querySelector("dialog[open]")) return;
    opener.current = document.activeElement as HTMLElement;
    setQuery(""); modal.current?.showModal(); input.current?.focus();
  }
  useEffect(() => {
    const shortcut = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault(); if(modal.current?.open) modal.current.close(); else open();
      }
    };
    window.addEventListener("keydown",shortcut);
    return () => window.removeEventListener("keydown",shortcut);
  },[]);
  const results = entries.filter(e=>e.label.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").includes(query.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"")));
  return <><button className="palette-trigger" title="Search portfolio (Ctrl or Cmd + K)" aria-keyshortcuts="Control+K Meta+K" onClick={open}><Search size={17} aria-hidden/><span>Search<span className="sr-only"> portfolio</span></span></button>
    <dialog className="palette" ref={modal} aria-label="Search portfolio" onClose={()=>opener.current?.focus({ preventScroll: true })} onKeyDown={e=>{
      if(e.key==="Escape"){e.preventDefault();modal.current?.close();return;}
      const links=Array.from(modal.current?.querySelectorAll("a") ?? []);
      if (!links.length) return;
      if(e.key==="Enter" && e.target===input.current){e.preventDefault();links[0].click();}
      if(e.key==="ArrowDown" || e.key==="ArrowUp"){
        e.preventDefault();const i=links.indexOf(document.activeElement as HTMLAnchorElement);
        links[(i<0 ? (e.key==="ArrowDown"?0:links.length-1) : (i+(e.key==="ArrowDown"?1:-1)+links.length)%links.length)].focus();
      }
    }}>
      <div className="palette-head"><label htmlFor="command-query">Find a destination</label><button onClick={()=>modal.current?.close()}>Close</button></div>
      <input ref={input} id="command-query" type="search" placeholder="Search sections, projects and links" value={query} onChange={e=>setQuery(e.target.value)}/>
      <div className="results">{results.map(r=><a key={r.href} href={r.href} download={r.href===profile.resume || undefined} onClick={()=>{
        const target = new URL(r.href,location.href);
        if(target.pathname===location.pathname && target.hash){
          const section=document.getElementById(target.hash.slice(1));
          if(section){section.tabIndex=-1;opener.current=section;}
        }
        modal.current?.close();
      }}>{r.label}</a>)}</div>
      <small role="status">{results.length} destinations</small>
    </dialog></>;
}
