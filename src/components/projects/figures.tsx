import Image from "next/image";
import { slisMedia } from "@/content/slis-media";

export function CommandFigure() {
  return <figure className="command-figure"><svg viewBox="0 0 480 140" aria-hidden="true">
    <g fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M18 42H175L210 70H450M18 103H174L210 70" />
      {Array.from({length: 38}, (_, i) => {
        const height = 2 + Math.abs(Math.sin(i * 1.13) * Math.sin(i / 7)) * 24;
        return <path key={i} d={`M${28 + i * 3.6} ${42-height}v${height*2}`} />;
      })}
      <circle cx="210" cy="70" r="7" />
    </g><g fill="currentColor" fontSize="13"><text x="22" y="84">Voice</text><text x="22" y="125">Typed</text><text x="255" y="57">Shared command worker</text></g>
  </svg><figcaption>Command architecture · simulated voice signal</figcaption></figure>;
}

export function DashboardFigure() {
  const image = slisMedia.dashboard;
  return <figure className="dashboard-figure"><Image {...{ src: image.src, width: image.width, height: image.height, alt: image.alt }} /><figcaption>{image.caption}</figcaption></figure>;
}
