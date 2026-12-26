"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { usePathname } from "next/navigation";
import { useRef } from "react";

import { motionAllowed } from "@/lib/motion";
import { navigation } from "@/lib/site";

import { Balloon, Cloud, Star, Wave } from "./decorations";
import { Logo } from "./logo";
import { MobileMenu } from "./mobile-menu";
import { NavLink } from "./nav-link";
import { QuoteButton } from "./quote-button";

gsap.registerPlugin(useGSAP);

export function Navbar() {
  const pathname = usePathname();
  const root = useRef<HTMLElement>(null);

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
    <header ref={root} className="layout-full relative z-10 mb-[clamp(0.875rem,2.5vw,2.25rem)] bg-surface-sky font-body">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <Cloud className="absolute top-1 left-[22%] hidden h-7 w-auto opacity-80 sm:block" />
        <Cloud className="absolute right-[30%] -bottom-1 hidden h-5 w-auto opacity-70 md:block" />
      </div>
      <div className="layout-fluid relative flex min-h-20 flex-wrap items-center justify-between gap-x-1 gap-y-2 py-2 sm:gap-4 lg:min-h-24">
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
      <Wave className="pointer-events-none absolute top-[calc(100%-1px)] left-0 h-[clamp(0.875rem,2.5vw,2.25rem)] w-full" />
    </header>
  );
}
