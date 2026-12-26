/*
 * Desenhos originais e provisórios. As ilustrações de materiais/ ainda não têm
 * licença informada e não podem ir para o site sem essa confirmação.
 */
type Props = { className?: string };

export function Balloon({ className }: Props) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 32 56" className={className}>
      <path d="M16 38c-4 6 4 9 0 17" fill="none" stroke="var(--color-ink-default)" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M16 2C8 2 3 9 3 17c0 10 8 19 13 19s13-9 13-19C29 9 24 2 16 2Z" fill="var(--color-brand-coral)" />
      <path d="m16 35-4 5h8Z" fill="var(--color-brand-coral)" />
      <path d="M9 15c0-4 2-7 5-8" fill="none" stroke="var(--color-surface-white)" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export function Cloud({ className }: Props) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 80 44" className={className}>
      <path
        d="M18 40C8 40 3 34 3 28s5-11 12-11c1-9 9-14 17-14 7 0 13 4 15 10 2-2 5-3 8-3 7 0 12 5 12 12 6 0 10 4 10 9s-5 9-11 9Z"
        fill="var(--color-surface-white)"
      />
    </svg>
  );
}

export function Star({ className }: Props) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" className={className}>
      <path
        d="m12 2 3 6.500 7 .800-5 4.800 1.500 7L12 17.500 5.500 21 7 14 2 9.300l7-.800Z"
        fill="var(--color-brand-yellow)"
        stroke="var(--color-ink-default)"
        strokeWidth="1.300"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Traçado da estrada, em um viewBox de 1440 x 40 esticado na largura da barra. */
export const roadPath = "M0 14C90 32 150 34 270 18S460 2 580 18 790 32 900 16 1090 4 1180 18 1360 28 1440 10";

/** Borda inferior ondulada: recorte na cor da barra e uma estradinha de caderno. */
export function Wave({ className }: Props) {
  return (
    <svg data-wave aria-hidden="true" focusable="false" viewBox="0 0 1440 40" preserveAspectRatio="none" className={className}>
      <path
        d="M0 0H1440V16C1360 34 1270 38 1180 24S1010 6 900 22 700 40 580 24 390 8 270 24 90 38 0 20Z"
        fill="var(--color-surface-sky)"
      />
      <path d={roadPath} fill="none" stroke="var(--color-ink-muted)" strokeWidth="5" vectorEffect="non-scaling-stroke" />
      <path
        d={roadPath}
        fill="none"
        stroke="var(--color-surface-white)"
        strokeWidth="1.5"
        strokeDasharray="7 7"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

function Wheel({ x }: { x: number }) {
  return (
    <g data-wheel>
      <circle cx={x} cy="29" r="9" fill="var(--color-ink-default)" />
      <circle cx={x} cy="29" r="4.500" fill="var(--color-surface-white)" />
      <path d={`M${x - 4.5} 29h9M${x} 24.500v9`} stroke="var(--color-ink-muted)" strokeWidth="1.500" />
    </g>
  );
}

/** Carrinho original e provisório, virado para a direita. */
export function Car({ className }: Props) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 64 38.5" overflow="visible" className={className}>
      <g data-car-body stroke="var(--color-ink-default)" strokeWidth="1.800" strokeLinejoin="round" strokeLinecap="round">
        <path d="M15 17V3" fill="none" />
        <path d="M15 3 3 6.500 15 10Z" fill="var(--color-brand-pink)" />
        <path d="M22 17c1-8 5-11 11-11s9 4 11 11" fill="var(--color-surface-white)" />
        <path d="M5 28v-7c0-3 2-4 5-4h38c8 0 13 3 13 8v3Z" fill="var(--color-brand-yellow)" />
        <path d="M7 29c0-11 17-11 17 0M40 29c0-11 17-11 17 0" fill="var(--color-brand-coral)" />
        <circle cx="58" cy="23" r="1.500" fill="var(--color-surface-white)" />
      </g>
      <Wheel x={15} />
      <Wheel x={49} />
    </svg>
  );
}
