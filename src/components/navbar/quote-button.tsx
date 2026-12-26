"use client";

import gsap from "gsap";
import { MessageCircle } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";

import { prefersReducedMotion } from "@/lib/motion";
import { quoteHref } from "@/lib/site";
import { useHighlight } from "@/lib/use-highlight";

type Props = { compact?: boolean; className?: string; onClick?: () => void };

export function QuoteButton({ compact = false, className = "", onClick }: Props) {
  const link = useRef<HTMLAnchorElement>(null);

  useHighlight(link, (element, active) => {
    if (!active || prefersReducedMotion()) return;
    gsap.fromTo(element.querySelector("svg"), { rotation: -18 }, { rotation: 0, duration: 0.7, ease: "elastic.out(1.4, 0.3)", overwrite: true });
  });

  return (
    <Link
      ref={link}
      href={quoteHref}
      prefetch={false}
      onClick={onClick}
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-pill bg-action-primary px-3 sm:px-4 text-ui font-bold text-surface-white shadow-raised transition-[background-color,scale] duration-(--motion-fast) hover:bg-action-hover active:scale-98 xl:px-6 xl:text-body ${className}`}
    >
      <MessageCircle aria-hidden="true" className={`size-5 shrink-0 ${compact ? "hidden min-[22.5rem]:block" : ""}`} />
      {compact ? (
        <span>
          <span className="sr-only sm:not-sr-only">Solicitar </span>
          <span className="capitalize sm:normal-case">orçamento</span>
        </span>
      ) : (
        "Solicitar orçamento"
      )}
    </Link>
  );
}
