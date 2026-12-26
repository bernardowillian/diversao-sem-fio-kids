/*
 * Painel lateral no padrão do Sheet do shadcn/ui, sobre o Dialog do Radix.
 * As animações ficam a cargo do GSAP em quem usa o componente.
 */
"use client";

import * as Dialog from "@radix-ui/react-dialog";
import type { ComponentProps } from "react";

export const Sheet = Dialog.Root;
export const SheetTrigger = Dialog.Trigger;
export const SheetClose = Dialog.Close;
export const SheetPortal = Dialog.Portal;
export const SheetTitle = Dialog.Title;

export function SheetOverlay({ className = "", ...props }: ComponentProps<typeof Dialog.Overlay>) {
  return <Dialog.Overlay className={`fixed inset-0 z-40 bg-ink-default/50 ${className}`} {...props} />;
}

export function SheetContent({ className = "", ...props }: ComponentProps<typeof Dialog.Content>) {
  return (
    <Dialog.Content
      aria-describedby={undefined}
      className={`fixed inset-y-0 right-0 z-50 overflow-y-auto overscroll-contain ${className}`}
      {...props}
    />
  );
}
