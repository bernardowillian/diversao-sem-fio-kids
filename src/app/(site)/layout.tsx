import type { ReactNode } from "react";

import { Navbar } from "@/components/navbar/navbar";

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <a
        href="#conteudo"
        className="sr-only rounded-button bg-surface-white font-body text-ui text-ink-default focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-3"
      >
        Pular para o conteúdo
      </a>
      <Navbar />
      {children}
    </>
  );
}
