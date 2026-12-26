"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { useEffect, useRef } from "react";

import { motionAllowed, motionReduced } from "@/lib/motion";

import { Car, Cloud, roadPath, Wave } from "./decorations";

gsap.registerPlugin(useGSAP, MotionPathPlugin);

/** Uma travessia completa do carrinho, em segundos. */
const DRIVE_SECONDS = 14;

/*
 * Profundidade: as nuvens menores são mais claras e lentas. `phase` é a posição
 * no percurso ao carregar, e também a posição parada com movimento reduzido.
 */
const clouds = [
  { phase: 0.06, seconds: 95, box: "top-1 -left-10 w-[calc(100%+2.5rem)]", size: "w-10 opacity-50" },
  { phase: 0.22, seconds: 48, box: "top-[38%] -left-24 w-[calc(100%+6rem)]", size: "w-24 opacity-80" },
  { phase: 0.45, seconds: 70, box: "bottom-0 -left-16 w-[calc(100%+4rem)]", size: "w-16 opacity-65" },
  { phase: 0.68, seconds: 56, box: "top-0 -left-20 w-[calc(100%+5rem)]", size: "w-20 opacity-75" },
  { phase: 0.86, seconds: 85, box: "top-[55%] -left-12 w-[calc(100%+3rem)]", size: "w-12 opacity-55" },
];

/**
 * O traçado da estrada em pixels, nas coordenadas da faixa onde o carrinho
 * anda, prolongado pela tangente nas duas pontas para entrar e sair de cena.
 */
function screenRoad(wave: DOMRect, track: DOMRect, lead: number) {
  const sx = wave.width / 1440;
  const sy = wave.height / 40;
  const top = wave.top - track.top;
  const x = (value: number) => +(value * sx).toFixed(2);
  const y = (value: number) => +(top + value * sy).toFixed(2);
  const curve = roadPath.replace(/(\d+) (\d+)/g, (_, px, py) => `${x(Number(px))} ${y(Number(py))}`);
  const startSlope = (18 * sy) / (90 * sx);
  const endSlope = (-18 * sy) / (80 * sx);

  return (
    `M${-lead} ${y(14) - startSlope * lead}L` +
    curve.slice(1) +
    `L${wave.width + lead} ${y(10) + endSlope * lead}`
  );
}

/** Nuvens, borda ondulada e carrinho. Só decoração, sem eventos de ponteiro. */
export function Scenery({ paused }: { paused: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const userPaused = useRef(paused);
  const sync = useRef<() => void>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add({ motion: motionAllowed, reduced: motionReduced }, (context) => {
        const reduced = Boolean(context.conditions?.reduced);
        const find = gsap.utils.selector(root);
        const track = find("[data-road]")[0] as HTMLElement;
        const wave = find("[data-wave]")[0] as unknown as SVGSVGElement;
        const car = find("[data-car]")[0] as HTMLElement;
        const loops: gsap.core.Animation[] = [];
        let drive: gsap.core.Timeline | null = null;
        let visible = true;

        const play = () => {
          const running = visible && !document.hidden && !userPaused.current;
          [...loops, drive].forEach((animation) => animation?.paused(!running));
        };

        if (!reduced) {
          find("[data-cloud]").forEach((cloud, index) => {
            const { phase, seconds } = clouds[index];
            loops.push(
              gsap
                .fromTo(cloud, { x: 0, xPercent: 0 }, { x: 0, xPercent: 100, duration: seconds, ease: "none", repeat: -1 })
                .progress(phase),
            );
          });
          loops.push(
            gsap.to(find("[data-car-body]"), { y: 1.4, duration: 0.28, ease: "sine.inOut", repeat: -1, yoyo: true }),
          );
        }

        // O caminho depende do tamanho da barra: refeito a cada mudança.
        const build = () => {
          const progress = drive?.progress() ?? (reduced ? 0.72 : 0.12);
          drive?.kill();

          const width = car.offsetWidth;
          const path = screenRoad(wave.getBoundingClientRect(), track.getBoundingClientRect(), width);
          const length = MotionPathPlugin.getLength(MotionPathPlugin.getRawPath(path));
          // Raio da roda no viewBox do carrinho: 9 de 64.
          const turns = length / (2 * Math.PI * ((9 * width) / 64));

          gsap.set(car, { xPercent: -50, yPercent: -100, transformOrigin: "50% 100%", visibility: "visible" });
          drive = gsap
            .timeline({ repeat: -1, paused: true })
            .to(car, { motionPath: { path, autoRotate: true }, duration: DRIVE_SECONDS, ease: "none" }, 0)
            .fromTo(
              find("[data-wheel]"),
              { rotation: 0 },
              { rotation: turns * 360, transformOrigin: "50% 50%", duration: DRIVE_SECONDS, ease: "none" },
              0,
            )
            .progress(progress);
          if (!reduced) play();
        };

        const resize = new ResizeObserver(build);
        resize.observe(track);
        const viewport = new IntersectionObserver(([entry]) => {
          visible = entry.isIntersecting;
          if (!reduced) play();
        });
        viewport.observe(track);

        if (!reduced) {
          sync.current = play;
          document.addEventListener("visibilitychange", play);
          play();
        }

        return () => {
          sync.current = null;
          resize.disconnect();
          viewport.disconnect();
          document.removeEventListener("visibilitychange", play);
          drive?.kill();
        };
      });
    },
    { scope: root },
  );

  useEffect(() => {
    userPaused.current = paused;
    sync.current?.();
  }, [paused]);

  return (
    <div ref={root} aria-hidden="true" className="pointer-events-none absolute inset-0">
      <div className="absolute inset-0 overflow-hidden">
        {clouds.map(({ phase, box, size }) => (
          <div key={phase} data-cloud className={`absolute ${box}`} style={{ transform: `translateX(${phase * 100}%)` }}>
            <Cloud className={`block h-auto ${size}`} />
          </div>
        ))}
      </div>
      <Wave className="absolute top-[calc(100%-1px)] left-0 h-(--wave-height) w-full" />
      <div data-road className="absolute inset-x-0 top-[calc(100%-3rem)] h-[calc(3rem+var(--wave-height))] overflow-hidden">
        <div data-car className="invisible absolute top-0 left-0 w-8 lg:w-12">
          <Car className="block h-auto w-full" />
        </div>
      </div>
    </div>
  );
}
