"use client";
import {useState} from "react";

const services = {
  Identity:"Establishes the session and manages accounts. All four services share the JWT signing configuration.",
  Student:"Handles applicants and registrar review. Approval turns a reviewed application into learner records.",
  Enrollment:"Owns attendance, grades and school forms. The same academic records supply adviser analytics.",
  Billing:"Reads enrollment mappings and maintains fees, invoices, installments and payments in the shared database.",
};
export function ServiceExplorer(){
  const [service,select]=useState<keyof typeof services>("Identity");
  return <figure className="lab topology"><div className="lab-label">Service architecture</div><strong>React frontend</strong><div className="bus"/>
    <div className="switches">{(Object.keys(services) as (keyof typeof services)[]).map(name=><button key={name} onClick={()=>select(name)} aria-pressed={name===service}>{name}</button>)}</div>
    <svg className="service-map" viewBox="0 0 500 160" aria-label={"React frontend through "+service+" to shared PostgreSQL"} role="img">
      {Object.keys(services).map((name,i)=>{
        const y=22+i*38;
        return <g key={name} className={service===name?"selected-branch":""}>
          <path d={`M64 80H85L145 ${y}H184 M316 ${y}H355L415 80H436`}/>
          <rect x="184" y={y-13} width="132" height="26" rx="5"/><text x="250" y={y+4}>{name}</text>
        </g>;
      })}<text x="34" y="84">React</text><text x="468" y="84">SQL</text>
    </svg><div className="flow-track" key={service}><i className="service-packet" aria-hidden="true" /><span>{service} records</span></div><strong>Shared PostgreSQL database</strong>
    <p role="status">{services[service]}</p><figcaption>Distributed monolith · four Django REST processes</figcaption></figure>;
}
const bands=["Lower","Middle","Upper"] as const;
export function CohortExample(){
  const [band,select]=useState<number | null>(null);
  return <figure className="lab"><div className="lab-label">Synthetic learner clustering</div>
    <svg className="cohort-map" viewBox="0 0 340 150" role="img" aria-label="Illustrative groups occupy lower, middle and upper grade and attendance bands">
      <path d="M34 16v103h280" fill="none" stroke="currentColor"/><text x="4" y="14">Grade</text><text x="202" y="143">Attendance</text>
      {bands.map((name,i)=><g key={name} data-selected={band===i} opacity={band===null||i===band?1:.25} fill={["var(--analytics)","var(--ai)","var(--engineering)"][i]}>
        <text x={57+86*i} y={70-22*i}>{name}</text>
        {[[0,0],[12,6],[24,-3],[31,5]].map(([x,y])=><circle key={x} cx={62+86*i+x} cy={86-22*i+y} r="4"/>)}</g>)}
    </svg><div className="switches">{bands.map((name,i)=><button key={name} aria-pressed={band===i} onClick={()=>select(i===band?null:i)}>{name} band</button>)}</div>
    <p role="status">{band===null?"Three groups of four fictional points.":bands[band]+" band: four fictional points with similar observed features."}</p>
    <figcaption>Illustrative positions · group separation describes this cohort. A rule-based follow-up flag answers a separate question.</figcaption></figure>;
}
