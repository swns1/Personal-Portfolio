"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function SceneObserver(){
  const pathname=usePathname();
  useEffect(()=>{
    const observer=new IntersectionObserver(entries=>{
      for(const entry of entries){
        const el=entry.target as HTMLElement;
        el.toggleAttribute("data-onscreen",entry.isIntersecting);
        if(entry.isIntersecting) el.setAttribute("data-revealed","");
      }
    });
    document.querySelectorAll(".chapter,.showcase,.skill-grid article,.network-panel,.study-intro,.capture,.deck,.proof,.bio,.photograph,.practice,.ashheading,.slishead,.folio-about,footer").forEach(el=>observer.observe(el));
    return ()=>observer.disconnect();
  },[pathname]);
  return null;
}
