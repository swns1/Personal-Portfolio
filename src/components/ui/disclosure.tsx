"use client";

import { useEffect, useRef, type ReactNode } from "react";

type Props = { label: string; icon: ReactNode; children: ReactNode; className?: string };

export function Disclosure({ label, icon, children, className = "" }: Props) {
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    function outside(event: Event) {
      if (event.target instanceof Node && !el?.contains(event.target) && el?.open) el.open = false;
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, []);

  return (
    <details ref={ref} className={`disclosure ${className}`} name="header-controls"
      onKeyDown={event => {
        if (event.key === "Escape" && ref.current?.open) {
          event.preventDefault();
          ref.current.open = false;
          ref.current.querySelector("summary")?.focus();
        }
      }}
      onClick={event => {
        const link = event.target instanceof Element ? event.target.closest("a") : null;
        if (link && ref.current) {
          ref.current.open = false;
          if (link.hash && link.pathname === location.pathname) {
            document.getElementById(link.hash.slice(1))?.focus({ preventScroll: true });
          }
        }
      }}>
      <summary aria-label={label} title={label}>{icon}<span className="sr-only">{label}</span></summary>
      <div className="popover">{children}</div>
    </details>
  );
}
