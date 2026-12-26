"use client";

import gsap from "gsap";
import Link from "next/link";
import { useRef } from "react";

import { prefersReducedMotion } from "@/lib/motion";
import { useHighlight } from "@/lib/use-highlight";

type Props = { href: string; label: string; current: boolean };

/** Link com um risco de giz desenhado sob o texto no hover e no foco. */
export function NavLink({ href, label, current }: Props) {
  const link = useRef<HTMLAnchorElement>(null);

  useHighlight(link, (element, active) => {
    gsap.to(element.querySelector("path"), {
      strokeDashoffset: active || element.hasAttribute("aria-current") ? 0 : 1,
      duration: prefersReducedMotion() ? 0 : 0.35,
      ease: "power2.out",
      overwrite: true,
    });
  });

  return (
    <Link
      ref={link}
      href={href}
      // As páginas de destino ainda não existem; o prefetch geraria 404 no console.
      prefetch={false}
      aria-current={current ? "page" : undefined}
      className="relative inline-flex min-h-11 items-center rounded-field px-2 text-ui font-bold whitespace-nowrap text-ink-default xl:px-3 xl:text-body"
    >
      {label}
      <svg aria-hidden="true" focusable="false" viewBox="0 0 100 10" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-1.5 bottom-1 h-2 w-[calc(100%-0.75rem)]">
        <path
          d="M2 6C18 2 30 9 46 5s30-3 52 1"
          fill="none"
          stroke="var(--color-action-primary)"
          strokeWidth="3"
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray="1 2"
          strokeDashoffset={current ? 0 : 1}
        />
      </svg>
    </Link>
  );
}
