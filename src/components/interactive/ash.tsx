"use client";
import { useEffect,useRef,useState } from "react";
import { useReduceEffects } from "@/components/preferences/providers";
import { CommandFigure } from "@/components/projects/figures";

const worker=["Shared worker • queue the request","Intent processing • match skill and target"];
const voice=["Wake word • Ash","Voice activity detection • find the end of speech","Local recognition • open Calculator",...worker,"Windows dispatch • open Calculator","Response • acknowledge request"];
const typed=["Typed request • open Calculator",...worker,"Windows dispatch • open Calculator","Response • acknowledge request"];
const confirm=[...voice.slice(0,2),"Local recognition • close a demo app",...worker,"Confirmation • user clicks Cancel","Late spoken Yes • question already resolved","Response • leave the app open"];
const paths={Voice:voice,Typed:typed,Confirmation:confirm};
export function CommandSimulation(){
  const [mode,setMode]=useState<keyof typeof paths>("Voice");
  const [step,setStep]=useState(0),[playing,setPlaying]=useState(false);
  const ref=useRef<HTMLElement>(null),reduce=useReduceEffects();
  const stages=paths[mode];
  useEffect(()=>{
    if(!playing)return;
    if(reduce || step===stages.length-1){const id=requestAnimationFrame(()=>setPlaying(false));return ()=>cancelAnimationFrame(id);}
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) setPlaying(false);
    });
    if (ref.current) observer.observe(ref.current);
    const id=window.setTimeout(()=>setStep(i=>Math.min(i+1,stages.length-1)),1200);
    const hide=()=>{if(document.hidden){clearTimeout(id);setPlaying(false);}};
    document.addEventListener("visibilitychange",hide);
    return ()=>{observer.disconnect();clearTimeout(id);document.removeEventListener("visibilitychange",hide);};
  },[playing,reduce,step,stages]);
  function replay(){setStep(0);setPlaying(!reduce);}
  return <section className="lab" ref={ref} aria-label="Simulated voice command" data-wave={playing && !reduce && mode!=="Typed"}>
    <div className="lab-label">Simulated command</div><CommandFigure/>
    <div className="switches">{(Object.keys(paths) as (keyof typeof paths)[]).map(key=><button key={key} aria-pressed={mode===key} onClick={()=>{setPlaying(false);setMode(key);setStep(0);}}>{key}</button>)}</div>
    <div className="command-steps" aria-hidden="true">
      {stages.map((label, index) => <i key={label} data-complete={index <= step} />)}
    </div>
    <p className="readout" role="status">{step+1} / {stages.length} · {stages[step]}</p>
    <div className="switches"><button disabled={reduce} onClick={()=>{if(step===stages.length-1)setStep(0);setPlaying(!playing);}}>{playing?"Pause":"Play"}</button><button onClick={replay}>Replay</button><button disabled={step===stages.length-1} onClick={()=>{setPlaying(false);setStep(step+1);}}>Step</button></div>
    {reduce && <small>Reduced motion · use Step to advance.</small>}
    <details><summary>Read the complete sequence</summary><ol>{stages.map(s=><li key={s}>{s}</li>)}</ol></details>
  </section>;
}
const metrics={
  Agreement:{labels:["Baseline","Vocabulary hints"],values:[86,94],scale:100,unit:"%",caption:"Parsed intent and target · 50 commands, one speaker"},
  "Word error rate":{labels:["Baseline","Vocabulary hints"],values:[12.6,5.7],scale:100,unit:"%",caption:"Transcription edits · same 50 commands, one speaker"},
  Latency:{labels:["Ryzen 5 5600","RTX 4060"],values:[1800,139],scale:1800,unit:" ms",caption:"Separate synthetic-voice benchmark · median transcription only"},
};
export function ResultPlot({hardware=false}:{hardware?:boolean}){
  const [selected,setSelected]=useState<keyof typeof metrics>(hardware?"Latency":"Agreement");
  const [reversed,reverse]=useState(false);
  const metric=metrics[selected];
  return <figure className="lab"><div className="lab-label">{hardware?"Hardware benchmark":"Speech experiment"}</div>
    <div className="switches">{hardware?<button aria-pressed={reversed} onClick={()=>reverse(!reversed)}>GPU first</button>: (["Agreement","Word error rate"] as const).map(k=><button key={k} aria-pressed={selected===k} onClick={()=>setSelected(k)}>{k}</button>)}</div>
    <div role="status">{(reversed?[1,0]:[0,1]).map(i=><div className="measure" key={metric.labels[i]}><span>{metric.labels[i]}</span><strong>{metric.values[i].toLocaleString("en-US")}{metric.unit}</strong><i style={{width:100*metric.values[i]/metric.scale+"%"}}/></div>)}</div>
    <figcaption>{metric.caption}</figcaption></figure>;
}
