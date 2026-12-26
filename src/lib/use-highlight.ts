"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import type { RefObject } from "react";

gsap.registerPlugin(useGSAP);

/**
 * Liga uma animação a hover e foco por teclado, com a limpeza do GSAP
 * (contextSafe) e a remoção dos ouvintes na desmontagem.
 */
export function useHighlight(
  target: RefObject<HTMLElement | null>,
  animate: (element: HTMLElement, active: boolean) => void,
) {
  useGSAP((_context, contextSafe) => {
    const element = target.current;
    if (!element || !contextSafe) return;

    const enter = contextSafe(() => animate(element, true));
    const leave = contextSafe(() => animate(element, element.matches(":focus-visible")));
    const blur = contextSafe(() => animate(element, false));
    const events = [
      ["pointerenter", enter],
      ["focus", enter],
      ["pointerleave", leave],
      ["blur", blur],
    ] as const;

    events.forEach(([type, listener]) => element.addEventListener(type, listener));
    return () => events.forEach(([type, listener]) => element.removeEventListener(type, listener));
  });
}
