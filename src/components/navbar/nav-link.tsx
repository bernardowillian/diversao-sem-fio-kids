"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Link from "next/link";
import { useRef } from "react";

import { chalk } from "@/lib/chalk";
import { useHighlight } from "@/lib/use-highlight";

import { ChalkLine } from "./chalk-line";

gsap.registerPlugin(useGSAP);

type Props = { href: string; label: string; current: boolean };

/** Link com um risco de giz escrito sob o texto no hover, no foco e na página ativa. */
export function NavLink({ href, label, current }: Props) {
  const link = useRef<HTMLAnchorElement>(null);
  const line = useRef<SVGPathElement>(null);

  useGSAP(
    () => {
      const element = link.current;
      if (!line.current || !element) return;
      const active = current || element.matches(":hover, :focus-visible");
      // A espera deixa a entrada da barra terminar antes da escrita.
      chalk(line.current, active, current ? 0.45 : 0);
    },
    { dependencies: [current] },
  );

  useHighlight(link, (element, active) => {
    if (line.current) chalk(line.current, active || element.hasAttribute("aria-current"));
  });

  return (
    <Link
      ref={link}
      href={href}
      // As páginas de destino ainda não existem; o prefetch geraria 404 no console.
      prefetch={false}
      aria-current={current ? "page" : undefined}
      className="relative inline-flex min-h-11 items-center rounded-field px-1.5 text-ui font-bold whitespace-nowrap text-ink-default xl:px-3 xl:text-body"
    >
      {label}
      <ChalkLine ref={line} className="absolute inset-x-1.5 bottom-1 h-2 w-[calc(100%-0.75rem)]" />
    </Link>
  );
}
