"use client";

import Image from "next/image";
import { useId, useRef } from "react";
import { Expand } from "lucide-react";
import type { slisMedia } from "@/content/slis-media";

type CaptureData = (typeof slisMedia)[keyof typeof slisMedia];

export function Capture({ image }: { image: CaptureData }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLAnchorElement>(null);
  const caption = useId();
  return <figure className="capture">
    <a href={image.src} ref={trigger} aria-label={`Expand image: ${image.alt}`} onClick={event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !dialog.current?.showModal) return;
      event.preventDefault(); dialog.current.showModal();
    }}>
      <Image src={image.src} alt={image.alt} width={image.width} height={image.height} />
      <span className="expand"><Expand size={16} aria-hidden /> Expand image</span>
    </a>
    <figcaption>{image.caption}</figcaption>
    <dialog ref={dialog} aria-labelledby={caption} onKeyDown={event => {
        // Close is the viewer's only focusable control.
        if (event.key === "Tab") {
          event.preventDefault();
          dialog.current?.querySelector("button")?.focus();
        }
      }} onClose={() => trigger.current?.focus()}>
      <div className="viewer-bar"><strong>Demonstration data</strong><button onClick={() => dialog.current?.close()}>Close image</button></div>
      <Image src={image.src} alt={image.alt} width={image.width} height={image.height} />
      <p id={caption}>{image.caption}</p>
    </dialog>
  </figure>;
}
