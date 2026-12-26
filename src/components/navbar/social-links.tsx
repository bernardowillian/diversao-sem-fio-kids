"use client";

import gsap from "gsap";
import { useRef, type ReactNode } from "react";

import { prefersReducedMotion } from "@/lib/motion";
import { instagramHref, whatsappHref } from "@/lib/site";
import { useHighlight } from "@/lib/use-highlight";

/* O Lucide não traz marcas; os dois sinais são desenhados aqui, no mesmo traço. */
const networks = [
  {
    label: "Instagram",
    href: instagramHref,
    hover: "hover:bg-surface-rose",
    icon: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5.5" />
        <circle cx="12" cy="12" r="4.2" />
        <circle cx="17.2" cy="6.8" r="1.3" fill="currentColor" stroke="none" />
      </>
    ),
  },
  {
    label: "WhatsApp",
    href: whatsappHref,
    hover: "hover:bg-surface-mint",
    icon: (
      <>
        <path d="M3 21.200 4.400 16.300A9.300 9.300 0 1 1 7.800 19.700Z" />
        <path
          d="M8.800 7.600c.5-.3 1.100-.2 1.300.3l.9 2.100c.1.3 0 .5-.2.8l-.6.700c.8 1.500 2 2.700 3.600 3.400l.700-.8c.2-.3.500-.3.800-.2l2 1c.3.1.4.4.3.800-.2 1-1.200 1.800-2.300 1.800-3.900-.1-7.700-3.900-7.800-7.600 0-1 .5-1.800 1.3-2.300Z"
          fill="currentColor"
          stroke="none"
        />
      </>
    ),
  },
];

function SocialLink({ label, href, hover, icon }: { label: string; href: string; hover: string; icon: ReactNode }) {
  const link = useRef<HTMLAnchorElement>(null);

  useHighlight(link, (element, active) => {
    if (prefersReducedMotion()) return;
    gsap.to(element.querySelector("svg"), {
      rotation: active ? -8 : 0,
      scale: active ? 1.15 : 1,
      duration: 0.35,
      ease: "back.out(2.5)",
      overwrite: true,
    });
  });

  return (
    <a
      ref={link}
      href={href}
      aria-label={label}
      title={label}
      className={`inline-flex size-11 shrink-0 items-center justify-center rounded-pill border-2 border-ink-default bg-surface-white text-ink-default transition-[background-color,scale] duration-(--motion-fast) active:scale-95 ${hover}`}
    >
      <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.800" strokeLinejoin="round" className="size-6">
        {icon}
      </svg>
    </a>
  );
}

export function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <ul aria-label="Redes sociais" className={className}>
      {networks.map((network) => (
        <li key={network.label}>
          <SocialLink {...network} />
        </li>
      ))}
    </ul>
  );
}
