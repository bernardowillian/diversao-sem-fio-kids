import type { Ref } from "react";

/** Risco de giz desenhado pelo DrawSVG; começa oculto. */
export function ChalkLine({ ref, className }: { ref?: Ref<SVGPathElement>; className: string }) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 100 10" preserveAspectRatio="none" className={`pointer-events-none ${className}`}>
      <path
        ref={ref}
        d="M2 6C18 2 30 9 46 5s30-3 52 1"
        fill="none"
        stroke="var(--color-action-primary)"
        strokeWidth="3"
        strokeLinecap="round"
        style={{ visibility: "hidden" }}
      />
    </svg>
  );
}
