import gsap from "gsap";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";

import { prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(DrawSVGPlugin);

const DRAW_SECONDS = 1;
const ERASE_SECONDS = 0.6;

/**
 * Escreve ou apaga o risco a partir do ponto em que ele estiver, para que
 * interações rápidas não provoquem saltos.
 */
export function chalk(path: SVGPathElement, show: boolean, delay = 0) {
  const [start, end] = DrawSVGPlugin.getPosition(path);
  const drawn = path.style.visibility === "hidden" ? 0 : (end - start) / DrawSVGPlugin.getLength(path);
  if (drawn === 0) {
    if (!show) return void gsap.killTweensOf(path);
    gsap.set(path, { drawSVG: "0%" });
  }

  const full = show ? DRAW_SECONDS : ERASE_SECONDS;
  const remaining = show ? 1 - drawn : drawn;

  gsap.to(path, {
    drawSVG: show ? "0% 100%" : "0% 0%",
    duration: prefersReducedMotion() ? 0 : Math.max(0.2, full * remaining),
    delay: prefersReducedMotion() ? 0 : delay,
    ease: "sine.inOut",
    overwrite: true,
    onStart: () => void gsap.set(path, { visibility: "visible" }),
    onComplete: () => void (show || gsap.set(path, { visibility: "hidden" })),
  });
}
