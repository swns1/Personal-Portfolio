"use client";
import {useEffect,useRef} from "react";
import {useAnimate} from "motion/react-mini";
import {useInView} from "motion/react";
import {useReduceEffects} from "@/components/preferences/providers";
import {ChartNoAxesColumnIncreasing, CodeXml, Network} from "lucide-react";
import {disciplines} from "@/content/disciplines";
const symbols = { analytics: ChartNoAxesColumnIncreasing, ai: Network, engineering: CodeXml };

export function DisciplineNetwork() {
  const ref=useRef<HTMLElement>(null);
  const visible=useInView(ref);
  const reduce=useReduceEffects();
  const [ring,animate]=useAnimate();
  useEffect(()=>{
    if (!visible || reduce || !matchMedia("(min-width:721px)").matches) return;
    const controls=animate(ring.current,{strokeDashoffset:[48,0]},{duration:.65});
    return ()=>controls.stop();
  },[visible,reduce,ring,animate]);
  return (
    <section ref={ref} onPointerMove={e=>{
      if(reduce || !visible || e.pointerType!=="mouse") return;
      const box=e.currentTarget.getBoundingClientRect();
      e.currentTarget.style.setProperty("--dx",((e.clientX-box.left)/box.width-.5)*8+"px");
      e.currentTarget.style.setProperty("--dy",((e.clientY-box.top)/box.height-.5)*8+"px");
    }} onPointerLeave={e=>{e.currentTarget.style.removeProperty("--dx");e.currentTarget.style.removeProperty("--dy");}} id="disciplines" tabIndex={-1} aria-labelledby="network-title" className="network-panel">
      <h2 className="eyebrow" id="network-title">Discipline network</h2>
      <svg aria-hidden="true" viewBox="0 0 500 300" className="orbits">
        <g fill="none" stroke="currentColor">
          <ellipse cx="250" cy="150" rx="193" ry="62" transform="rotate(-22 250 150)" />
          <ellipse cx="250" cy="150" rx="157" ry="70" transform="rotate(41 250 150)" />
          <ellipse cx="250" cy="150" rx="137" ry="72" transform="rotate(95 250 150)" />
          <circle ref={ring} cx="250" cy="150" r="99" strokeDasharray="2 6" />
          <circle className="signal" cx="0" cy="0" r="3" fill="var(--accent)" /><path d="m108 150 161-80 95 132Z" strokeDasharray="4 5" />
          <circle cx="250" cy="150" r="13" /><path d="M243 150h14m-7-7v14" />
        </g>
      </svg>
      <ul>{disciplines.map(field => {
        const Symbol = symbols[field.id];
        return <li className={`node ${field.id}`} key={field.id}>
          <a href={"#skills-"+field.id} className="node-link"><span className="node-icon"><Symbol size={22} aria-hidden /></span>
          <span aria-hidden>{field.short}</span><span className="sr-only">{field.name}</span></a>
        </li>;
      })}</ul>
    </section>
  );
}

