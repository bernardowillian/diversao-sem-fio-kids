"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Pause, Play } from "lucide-react";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";

import { motionAllowed } from "@/lib/motion";
import { navigation } from "@/lib/site";

import { Balloon, Star } from "./decorations";
import { Logo } from "./logo";
import { MobileMenu } from "./mobile-menu";
import { NavLink } from "./nav-link";
import { QuoteButton } from "./quote-button";
import { Scenery } from "./scenery";

gsap.registerPlugin(useGSAP);

export function Navbar() {
  const pathname = usePathname();
  const root = useRef<HTMLElement>(null);
  const [paused, setPaused] = useState(false);
  const PauseIcon = paused ? Play : Pause;

  // Só movimento e escala na entrada: o conteúdo nunca fica invisível.
  useGSAP(
    () => {
      gsap.matchMedia().add(motionAllowed, () => {
        gsap.from("[data-nav-enter]", { y: -14, duration: 0.45, ease: "back.out(2)", stagger: 0.04, clearProps: "transform" });
        // Movimento decorativo finito (menos de 5 s), sem repetição infinita.
        gsap.to("[data-nav-float]", { y: -5, rotation: 4, duration: 0.9, ease: "sine.inOut", yoyo: true, repeat: 3 });
        gsap.from("[data-nav-twinkle]", { scale: 0.4, rotation: -90, duration: 0.9, delay: 0.3, ease: "back.out(2)" });
      });
    },
    { scope: root },
  );

  return (
    <header ref={root} className="layout-full relative z-10 mb-(--wave-height) bg-surface-sky font-body [--wave-height:clamp(0.875rem,2.5vw,2.25rem)]">
      <Scenery paused={paused} />
      <div className="layout-fluid relative flex min-h-20 flex-wrap items-center justify-between gap-x-1 gap-y-2 pt-6 pb-5 sm:gap-4 lg:min-h-24 lg:py-4">
        <div data-nav-enter className="flex items-center gap-2">
          <Logo />
          <span data-nav-float className="hidden sm:block">
            <Balloon className="h-12 w-auto" />
          </span>
        </div>
        <nav aria-label="Navegação principal" className="hidden lg:block">
          <ul className="flex flex-wrap items-center justify-center xl:gap-1">
            {navigation.map(({ label, href }) => (
              <li key={href} data-nav-enter>
                <NavLink href={href} label={label} current={pathname === href} />
              </li>
            ))}
          </ul>
        </nav>
        <div data-nav-enter className="relative ml-auto flex flex-wrap items-center justify-end gap-2">
          <span data-nav-twinkle className="pointer-events-none absolute -top-2 -left-3 z-10 hidden sm:block">
            <Star className="size-6" />
          </span>
          <QuoteButton compact />
          <MobileMenu pathname={pathname} />
        </div>
      </div>
      {/* Parar os movimentos contínuos (WCAG 2.2.2). Com movimento reduzido não há o que parar. */}
      <button
        type="button"
        aria-label="Pausar animações decorativas"
        aria-pressed={paused}
        title={paused ? "Retomar animações" : "Pausar animações"}
        onClick={() => setPaused(!paused)}
        className="absolute top-0.5 right-0.5 inline-flex size-6 cursor-pointer items-center justify-center rounded-pill bg-surface-white/80 text-ink-default hover:bg-surface-white motion-reduce:hidden"
      >
        <PauseIcon aria-hidden="true" className="size-3" />
      </button>
    </header>
  );
}
