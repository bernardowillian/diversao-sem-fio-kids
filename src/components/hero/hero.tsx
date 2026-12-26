"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { RotateCcw } from "lucide-react";
import { useRef } from "react";

import { motionAllowed } from "@/lib/motion";
import { isPaused, setPaused, subscribePaused } from "@/lib/pause";

import { ChalkTitle } from "./chalk-title";
import { Balloon, Bunting, Cloud, Collage, Scribble, Star } from "./decorations";
import styles from "./hero.module.css";
import { writeName } from "./intro";

gsap.registerPlugin(useGSAP, DrawSVGPlugin);

const balloons = [
  { color: "coral", box: "left-[3%] top-[20%] w-[clamp(2rem,6vw,5.5rem)]" },
  { color: "blue", box: "left-[9%] top-[36%] w-[clamp(1.75rem,4vw,3.75rem)] max-md:hidden" },
  { color: "pink", box: "right-[4%] top-[18%] w-[clamp(2rem,5.5vw,5rem)]" },
  { color: "lilac", box: "right-[10%] top-[38%] w-[clamp(1.75rem,3.75vw,3.5rem)] max-md:hidden" },
];

const stars = [
  { color: "yellow", box: "left-[17%] top-[17%] w-[clamp(1.5rem,3.5vw,3rem)]" },
  { color: "pink", box: "right-[18%] top-[55%] w-[clamp(1.25rem,2.5vw,2.25rem)] max-md:hidden" },
  { color: "yellow", box: "right-[17%] top-[13%] w-[clamp(1.25rem,3vw,2.5rem)]" },
  { color: "green", box: "left-[2%] bottom-[4%] w-[clamp(1.5rem,3vw,2.75rem)]" },
];

const clouds = [
  { box: "left-[2%] top-[9%] w-[clamp(3.5rem,11vw,10rem)]", from: -160 },
  { box: "right-[1%] bottom-[34%] w-[clamp(3rem,8vw,7.5rem)] max-md:hidden", from: 160 },
  { box: "right-[3%] bottom-[14%] w-[clamp(3.5rem,9vw,8rem)]", from: 160 },
];

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const replay = useRef<() => void>(null);

  useGSAP(
    (_context, contextSafe) => {
      const hero = root.current!;
      const find = gsap.utils.selector(root);
      const media = gsap.matchMedia();

      media.add(motionAllowed, () => {
        const { timeline: writing, dust } = writeName(hero);
        const loops: gsap.core.Tween[] = [];
        const intro = gsap.timeline({ paused: true });

        // 0 a 0,5 s: a folha e os primeiros rabiscos.
        intro
          .from(find("[data-paper]"), { opacity: 0, duration: 0.5 }, 0)
          .from(find("[data-bunting]"), { yPercent: -60, opacity: 0, duration: 0.6, ease: "back.out(1.4)" }, 0.1)
          .from(find("[data-bunting] [data-draw]"), { drawSVG: "0%", duration: 0.9, ease: "sine.inOut" }, 0.1)
          .from(find("[data-flag]"), { scale: 0, transformOrigin: "50% 0%", duration: 0.35, stagger: 0.05, ease: "back.out(3)" }, 0.45)
          // 0,5 s em diante: o nome, no tempo que a escrita pedir.
          .add(writing, 0.5)
          // 1,5 a 3 s: céu de festa.
          .from(find("[data-cloud]"), { x: (index) => clouds[index].from, opacity: 0, duration: 1.4, stagger: 0.15, ease: "power2.out" }, 1.5)
          .from(find("[data-balloon]"), { y: () => hero.offsetHeight * 0.7, opacity: 0, duration: 1.7, stagger: 0.18, ease: "power2.out" }, 1.6)
          .from(find("[data-star] [data-draw]"), { drawSVG: "0%", duration: 0.7, stagger: 0.22, ease: "sine.inOut" }, 1.8)
          .from(find("[data-star-fill]"), { scale: 0, transformOrigin: "50% 50%", duration: 0.4, stagger: 0.22, ease: "back.out(3)" }, 2.3)
          .from(find("[data-scribble] [data-draw]"), { drawSVG: "0%", duration: 0.8, stagger: 0.25, ease: "sine.inOut" }, 2.2)
          // 3 a 4,5 s: os recortes são colados na folha.
          .from(
            find("[data-card]"),
            { y: 90, scale: 0.6, rotation: (index) => (index % 2 ? 16 : -16), opacity: 0, duration: 0.75, stagger: 0.2, ease: "back.out(1.6)" },
            3,
          );

        // Depois da abertura: balanços lentos.
        const float = (target: string, vars: gsap.TweenVars) =>
          find(target).forEach((element, index) => {
            loops.push(gsap.to(element, { ...vars, duration: 2.4 + index * 0.45, ease: "sine.inOut", yoyo: true, repeat: -1, paused: true }));
          });
        float("[data-bob]", { y: -12, rotation: 3 });
        float("[data-drift]", { x: 22 });
        float("[data-spin]", { rotation: 14, scale: 1.1 });

        hero.dataset.state = "ready";

        let visible = true;
        const play = () => {
          const running = visible && !document.hidden && !isPaused();
          intro.paused(!running);
          loops.forEach((loop) => loop.paused(!running));
          if (!running) gsap.getTweensOf(dust).forEach((tween) => tween.pause());
          else gsap.getTweensOf(dust).forEach((tween) => tween.resume());
        };

        const viewport = new IntersectionObserver(([entry]) => {
          visible = entry.isIntersecting;
          play();
        });
        viewport.observe(hero);
        document.addEventListener("visibilitychange", play);
        const unsubscribe = subscribePaused(play);
        replay.current = () => {
          gsap.set(find("[data-crayon]"), { display: "none" });
          intro.restart();
          setPaused(false);
        };

        // Cursor: as camadas se afastam de leve, só onde há ponteiro preciso.
        const layers = find("[data-depth]").map((layer) => ({
          depth: Number((layer as HTMLElement).dataset.depth),
          x: gsap.quickTo(layer, "x", { duration: 0.8, ease: "power3.out" }),
          y: gsap.quickTo(layer, "y", { duration: 0.8, ease: "power3.out" }),
        }));
        const parallax = (event: PointerEvent) => {
          if (event.pointerType !== "mouse" || isPaused()) return;
          const x = event.clientX / window.innerWidth - 0.5;
          const y = event.clientY / window.innerHeight - 0.5;
          layers.forEach((layer) => {
            layer.x(x * layer.depth);
            layer.y(y * layer.depth);
          });
        };
        // Cursor e toque: balões e recortes reagem.
        const wiggle = contextSafe!((event: Event) => {
          const target = (event.target as Element).closest("[data-wiggle]");
          if (!target || isPaused() || gsap.isTweening(target)) return;
          gsap.fromTo(target, { rotation: -6, scale: 1.06 }, { rotation: 0, scale: 1, duration: 0.9, ease: "elastic.out(1.2, 0.35)" });
        });
        hero.addEventListener("pointermove", parallax);
        hero.addEventListener("pointerover", wiggle);
        hero.addEventListener("pointerdown", wiggle);

        play();

        return () => {
          replay.current = null;
          unsubscribe();
          viewport.disconnect();
          document.removeEventListener("visibilitychange", play);
          hero.removeEventListener("pointermove", parallax);
          hero.removeEventListener("pointerover", wiggle);
          hero.removeEventListener("pointerdown", wiggle);
          gsap.killTweensOf(dust);
        };
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} data-state="pending" aria-label="Apresentação" className={styles.hero}>
      <div data-paper aria-hidden="true" className={styles.paper} />

      <div aria-hidden="true" className={styles.decor}>
        <div data-enter data-bunting className="top-[calc(var(--wave)+0.25rem)] left-0 w-[clamp(9rem,36vw,34rem)]">
          <Bunting />
        </div>
        <div data-enter data-bunting className="top-[calc(var(--wave)+0.25rem)] right-0 w-[clamp(9rem,36vw,34rem)]">
          <Bunting mirrored />
        </div>
        {clouds.map(({ box }) => (
          <div key={box} data-enter data-cloud className={box}>
            <div data-drift>
              <Cloud />
            </div>
          </div>
        ))}
        {balloons.map(({ color, box }, index) => (
          <div key={color} data-depth={index % 2 ? 14 : 30} className={box}>
            <div data-enter data-balloon>
              <div data-bob>
                <div data-tap data-wiggle>
                  <Balloon color={color} />
                </div>
              </div>
            </div>
          </div>
        ))}
        {stars.map(({ color, box }) => (
          <div key={box} data-depth="-18" className={box}>
            <div data-enter data-star data-spin>
              <Star color={color} />
            </div>
          </div>
        ))}
        <div data-enter data-scribble className="bottom-[1%] left-[14%] w-[clamp(4rem,9vw,8rem)]">
          <Scribble color="var(--color-brand-lilac)" d="M4 40c14-40 30 26 46-4s26 28 42 2 14-4 24-14" />
        </div>
        <div data-enter data-scribble className="top-[44%] left-[15%] w-[clamp(3rem,7vw,6rem)] max-xl:hidden">
          <Scribble color="var(--color-brand-coral)" d="M62 46C30 22 44 4 61 20c15-18 34 0 1 27M8 52c12-4 20-10 28-20" />
        </div>
        <div data-enter data-scribble className="top-[30%] right-[16%] w-[clamp(3rem,6vw,5.5rem)] max-xl:hidden">
          <Scribble color="var(--color-brand-pink)" d="M62 34c-8-2-9 11 2 11 14 0 16-24-2-27-22-3-30 26-12 37 22 12 52-6 44-30" />
        </div>
      </div>

      <ChalkTitle />
      <Collage />

      <button
        type="button"
        onClick={() => replay.current?.()}
        className="absolute right-3 bottom-3 z-10 inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-pill bg-surface-white px-4 font-body text-ui text-ink-default shadow-soft hover:bg-surface-sun motion-reduce:hidden [@media(scripting:none)]:hidden"
      >
        <RotateCcw aria-hidden="true" className="size-4" />
        Escrever de novo
      </button>
    </section>
  );
}
