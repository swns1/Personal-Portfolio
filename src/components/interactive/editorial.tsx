"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useReduceEffects } from "@/components/preferences/providers";
import { slisMedia } from "@/content/slis-media";
import { Capture } from "@/components/projects/capture";

export function CoverArtwork() {
  const reduced = useReduceEffects();
  return (
    <figure
      className="photograph"
      onPointerMove={(event) => {
        if (reduced || event.pointerType !== "mouse") return;
        const bounds = event.currentTarget.getBoundingClientRect();
        event.currentTarget.style.setProperty(
          "--x",
          ((event.clientX - bounds.left) / bounds.width - 0.5) * 14 + "px",
        );
        event.currentTarget.style.setProperty(
          "--y",
          ((event.clientY - bounds.top) / bounds.height - 0.5) * 10 + "px",
        );
      }}
      onPointerLeave={(event) => {
        event.currentTarget.style.removeProperty("--x");
        event.currentTarget.style.removeProperty("--y");
      }}
    >
      <picture>
        <source
          media="(max-width:650px)"
          srcSet="/images/editorial/circuit-mobile.webp"
        />
        <Image
          src="/images/editorial/circuit-cover.webp"
          fetchPriority="high"
          loading="eager"
          width={1774}
          height={887}
          alt="Studio illustration of etched glass, silver chips and a braided cable on a midnight-blue circuit board"
        />
      </picture>
      <svg className="cover-traces" aria-hidden="true" viewBox="0 0 1000 240" preserveAspectRatio="none">
        <path pathLength="100" d="M0 184 H226 L276 134 H390 L438 86 H700 L756 142 H1000" />
        <path pathLength="100" d="M60 0 L161 101 H324 L411 188 H680 L730 138 H884 L986 240" />
      </svg>
      <a className="pin audio" href="#ash">
        <b aria-hidden>↙</b> Ash / voice interface
      </a>
      <a className="pin data" href="#slis">
        <b aria-hidden>↘</b> SLIS / school analytics
      </a>
    </figure>
  );
}

export function RecordPlayer() {
  const reduce = useReduceEffects();
  const [stage, setStage] = useState<"ready" | "playing" | "parsed">("ready");
  useEffect(() => {
    if (stage !== "playing") return;
    const timer = setTimeout(() => setStage("parsed"), reduce ? 0 : 1400);
    return () => clearTimeout(timer);
  }, [stage, reduce]);
  return (
    <div data-stage={stage} className={"deck " + (stage === "playing" ? "active" : "")}>
      <div className={"disc " + (stage === "playing" ? "playing" : "")}>
        <Image
          className="polar"
          src="/images/editorial/polar.svg"
          alt=""
          width={200}
          height={200}
        />
        <div className="sticker">
          <span>ASH</span>
          <button
            onClick={() =>
              setStage(
                stage === "playing" ? "ready" : reduce ? "parsed" : "playing",
              )
            }
          >
            {stage === "playing" ? "Stop" : "▷ Play sample"}
          </button>
        </div>
      </div>
      <div className="sleeve">
        <h3>Two inputs. One command.</h3>
        <p>
          Voice and keyboard meet in a shared Windows command worker. Speech
          recognition runs locally.
        </p>
        <ol className="pipeline" aria-label="Simulated command flow">
          <li>Input</li>
          <li>Recognizer</li>
          <li>Worker</li>
        </ol>
        <div className="wave" aria-hidden>
          {Array.from({ length: 52 }, (_, i) => (
            <i
              key={i}
              style={{
                height:
                  Math.round(
                    8 + 88 * Math.abs(Math.sin(i * 2.45) * Math.cos(i * 0.18)),
                  ) + "%",
                animationDelay: (i % 7) * 40 + "ms",
              }}
            />
          ))}
        </div>
        <p className="transcript" role="status">
          {stage === "ready"
            ? "Scripted demo · “Open calculator”"
            : stage === "playing"
              ? "Recognized → “Open calculator”"
              : "Parsed intent → launch calculator (simulation)"}
        </p>
      </div>
    </div>
  );
}

const shots = [
  ["dashboard", "Dashboard"],
  ["applicant", "Applicant portal"],
  ["forms", "DepEd forms"],
  ["reportCard", "SF9 report"],
  ["clustering", "Clustering"],
  ["warning", "Early warning"],
  ["comparison", "Year comparison"],
] as const;
export function ProofSheet() {
  const [key, setKey] = useState<keyof typeof slisMedia>("dashboard");
  return (
    <div className="proof">
      <div className="proofbar">
        <span>School operations / Application proofs</span>
        <span>Demonstration data</span>
      </div>
      <Capture key={key} image={slisMedia[key]} />
      <div className="strip" aria-label="Application views">
        {shots.map(([id, label]) => (
          <button key={id} aria-pressed={key === id} onClick={() => setKey(id)}>
            <Image
              src={slisMedia[id].src.replace(
                "/images/slis/",
                "/images/editorial/proofs/",
              )}
              alt=""
              width={slisMedia[id].width}
              height={slisMedia[id].height}
            />
            <span>{label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
