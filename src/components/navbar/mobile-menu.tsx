"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { Sheet, SheetClose, SheetContent, SheetOverlay, SheetPortal, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { chalk } from "@/lib/chalk";
import { prefersReducedMotion } from "@/lib/motion";
import { navigation } from "@/lib/site";

import { ChalkLine } from "./chalk-line";
import { Balloon, Star } from "./decorations";
import { QuoteButton } from "./quote-button";
import { SocialLinks } from "./social-links";

gsap.registerPlugin(useGSAP);

const stickers = ["bg-surface-sun", "bg-surface-mint", "bg-surface-rose", "bg-surface-lilac"];

/** Escrito quando o painel termina de entrar. */
function ActiveLine() {
  const line = useRef<SVGPathElement>(null);
  useGSAP(() => {
    if (line.current) chalk(line.current, true, 0.35);
  });
  return <ChalkLine ref={line} className="absolute inset-x-0 -bottom-0.5 h-2 w-full" />;
}

export function MobileMenu({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  // Estado, e não ref: o conteúdo é montado em um portal depois da abertura.
  const [panel, setPanel] = useState<HTMLDivElement | null>(null);
  const overlay = useRef<HTMLDivElement>(null);
  const timeline = useRef<gsap.core.Timeline>(null);

  useGSAP(
    () => {
      if (!panel || prefersReducedMotion()) return;
      timeline.current = gsap
        .timeline({ onReverseComplete: () => setOpen(false) })
        .from(overlay.current, { autoAlpha: 0, duration: 0.2 })
        .from(panel, { xPercent: 100, duration: 0.3, ease: "power3.out" }, 0)
        .from(panel.querySelectorAll("[data-menu-item]"), { x: 32, rotation: 3, duration: 0.3, ease: "back.out(1.8)", stagger: 0.035 }, 0.1);
      return () => {
        timeline.current = null;
      };
    },
    { dependencies: [panel] },
  );

  // A barra completa assume a partir de 64rem; o menu não pode ficar preso aberto.
  useEffect(() => {
    const desktop = window.matchMedia("(width >= 64rem)");
    const close = () => desktop.matches && setOpen(false);
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, []);

  function handleOpenChange(next: boolean) {
    if (next) {
      setOpen(true);
      timeline.current?.play();
    } else if (timeline.current) {
      timeline.current.timeScale(1.6).reverse();
    } else {
      setOpen(false);
    }
  }

  // Ao seguir um link, fecha na hora para não disputar com a navegação.
  const leave = () => setOpen(false);

  return (
    <Sheet open={open} onOpenChange={handleOpenChange}>
      <SheetTrigger
        aria-label="Abrir menu"
        className="inline-flex size-12 shrink-0 cursor-pointer items-center justify-center rounded-button border-2 border-ink-default bg-surface-white text-ink-default lg:hidden"
      >
        <Menu aria-hidden="true" className="size-6" />
      </SheetTrigger>
      <SheetPortal>
        <SheetOverlay ref={overlay} />
        <SheetContent
          ref={setPanel}
          className="w-[min(22rem,100%)] bg-surface-canvas bg-[repeating-linear-gradient(transparent_0_2.4375rem,var(--color-surface-sky)_2.4375rem_2.5rem)] font-body shadow-raised"
        >
          <div className="flex min-h-full flex-col gap-4 px-5 pt-4 pb-8">
            <div className="flex items-center justify-between gap-3">
              <SheetTitle className="flex items-center gap-2 font-heading text-heading-2">
                <Balloon className="h-11 w-auto" />
                Menu
              </SheetTitle>
              <SheetClose
                aria-label="Fechar menu"
                className="inline-flex size-12 cursor-pointer items-center justify-center rounded-button border-2 border-ink-default bg-surface-white"
              >
                <X aria-hidden="true" className="size-6" />
              </SheetClose>
            </div>
            <nav aria-label="Navegação principal">
              <ul className="flex flex-col gap-2">
                {navigation.map(({ label, href }, index) => (
                  <li key={href} data-menu-item>
                    <Link
                      href={href}
                      prefetch={false}
                      onClick={leave}
                      aria-current={pathname === href ? "page" : undefined}
                      className={`flex min-h-12 items-center justify-between gap-3 rounded-card px-4 font-heading text-heading-3 text-ink-default shadow-soft ${stickers[index % stickers.length]} ${index % 2 ? "rotate-1" : "-rotate-1"}`}
                    >
                      <span className="relative pb-1">
                        {label}
                        {pathname === href ? <ActiveLine /> : null}
                      </span>
                      {pathname === href ? <Star className="size-6" /> : null}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div data-menu-item className="mt-2">
              <QuoteButton onClick={leave} className="w-full" />
            </div>
            <div data-menu-item>
              <SocialLinks className="flex justify-center gap-2" />
            </div>
          </div>
        </SheetContent>
      </SheetPortal>
    </Sheet>
  );
}
