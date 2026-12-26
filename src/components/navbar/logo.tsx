import Link from "next/link";

/** Assinatura provisória em tipografia, até o mantenedor fornecer o logotipo original. */
export function Logo() {
  return (
    <Link
      href="/"
      className="group inline-flex shrink-0 -rotate-2 flex-col rounded-card bg-surface-white px-2 py-1.5 font-heading leading-none text-ink-default shadow-soft sm:px-3.5"
    >
      <span className="text-[1.25rem] sm:text-[1.625rem]">Diversão </span>
      <span className="flex items-center gap-1 text-[1rem] whitespace-nowrap sm:text-[1.125rem]">
        Sem Fio{" "}
        <span className="rounded-pill bg-action-primary px-1.5 py-0.5 font-body text-[0.625rem] font-bold text-surface-white">
          KIDS
        </span>
      </span>
      <span className="sr-only">, página inicial</span>
    </Link>
  );
}
