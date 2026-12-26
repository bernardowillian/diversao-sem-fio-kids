import gsap from "gsap";

/** Velocidade da mão, em unidades do desenho por segundo. */
const PEN_SPEED = 610;
const PEN_LIFT = 0.035;

/**
 * Escreve o nome traço a traço. O giz acompanha a ponta do risco e solta pó; a
 * duração de cada traço vem do comprimento, para a mão ter ritmo constante.
 */
export function writeName(root: HTMLElement) {
  const timeline = gsap.timeline();
  const dust: Element[] = [];

  root.querySelectorAll<SVGSVGElement>("[data-word]").forEach((word) => {
    const crayon = word.querySelector<SVGGElement>("[data-crayon]")!;
    const specks = [...word.querySelectorAll<SVGCircleElement>("[data-dust] circle")];
    dust.push(...specks);
    let speck = 0;
    let travelled = 0;
    let first = true;

    word.querySelectorAll<SVGGElement>("[data-stroke]").forEach((stroke) => {
      const paths = [...stroke.querySelectorAll("path")];
      const core = stroke.querySelector<SVGPathElement>("[data-core]")!;
      const length = core.getTotalLength();
      const color = `var(--color-brand-${["coral", "pink", "yellow", "green", "blue", "lilac"][Number(stroke.dataset.stroke)]})`;
      const letter = stroke.parentNode as SVGGElement;
      // Ponto do traço nas coordenadas da palavra (a letra é inclinada).
      const point = (distance: number) =>
        core.getPointAtLength(distance).matrixTransform(letter.transform.baseVal.consolidate()!.matrix);
      const start = point(0);
      let last = 0;

      gsap.set(stroke, { visibility: "hidden" });
      gsap.set(paths, { drawSVG: "0%" });

      const pick = () => {
        gsap.set(crayon, { display: "inline" });
        crayon.querySelector<SVGPathElement>("[data-crayon-tip]")!.style.fill = color;
        crayon.querySelector<SVGPathElement>("[data-crayon-body]")!.style.fill = color;
      };

      if (first) timeline.set(crayon, { x: start.x, y: start.y }, ">");
      else timeline.to(crayon, { x: start.x, y: start.y, duration: PEN_LIFT + 0.02, ease: "sine.inOut" });
      first = false;

      timeline.to(paths, {
        drawSVG: "100%",
        duration: Math.max(0.07, length / PEN_SPEED),
        ease: "sine.inOut",
        onStart: () => {
          gsap.set(stroke, { visibility: "visible" });
          pick();
        },
        onUpdate() {
          const distance = this.ratio * length;
          const { x, y } = point(distance);
          gsap.set(crayon, { x, y });
          travelled += Math.abs(distance - last);
          last = distance;
          if (travelled < 16) return;
          travelled = 0;
          const particle = specks[speck++ % specks.length];
          particle.style.fill = color;
          gsap.set(particle, { attr: { cx: x + gsap.utils.random(-7, 7), cy: y + gsap.utils.random(-4, 7) } });
          gsap.fromTo(
            particle,
            { x: 0, y: 0, opacity: 0.95 },
            { x: gsap.utils.random(-14, 14), y: gsap.utils.random(10, 34), opacity: 0, duration: 0.7, ease: "power1.in", overwrite: true },
          );
        },
      });
    });

    // Ao terminar a palavra, o giz sai de cena.
    // call, e não set: um set seria revertido ao reiniciar e reexibiria o giz.
    timeline.call(() => void gsap.set(crayon, { display: "none" }));
  });

  return { timeline, dust };
}
