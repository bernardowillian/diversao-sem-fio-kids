import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { HexValue } from "./hex-value";
import styles from "./preview.module.css";

export const metadata: Metadata = {
  title: "Fundamentos do Design System | Diversão Sem Fio Kids",
};

const brand = [
  ["Coral", "brand-coral"],
  ["Azul", "brand-blue"],
  ["Lilás", "brand-lilac"],
  ["Verde", "brand-green"],
  ["Amarelo", "brand-yellow"],
  ["Rosa", "brand-pink"],
];

const palette = [
  {
    title: "Ações",
    tokens: ["action-primary", "action-hover", "action-whatsapp"],
  },
  {
    title: "Superfícies",
    tokens: ["surface-canvas", "surface-white", "surface-sky", "surface-mint", "surface-sun", "surface-lilac", "surface-rose", "surface-peach"],
  },
  {
    title: "Textos, bordas e foco",
    tokens: ["ink-default", "ink-muted", "border-control", "border-subtle", "focus-ring"],
  },
];

const states = [
  { name: "Sucesso", token: "status-success", colors: "bg-status-success-bg text-status-success" },
  { name: "Atenção", token: "status-warning", colors: "bg-status-warning-bg text-status-warning" },
  { name: "Erro", token: "status-danger", colors: "bg-status-danger-bg text-status-danger" },
  { name: "Desconhecido", token: "status-unknown", colors: "bg-status-unknown-bg text-status-unknown" },
  { name: "Desabilitado", token: "status-disabled", colors: "bg-status-disabled-bg text-status-disabled" },
];

const typography = [
  { label: "Display · 36–64 px", classes: "font-heading text-display", sample: "Brincar faz bem" },
  { label: "H1 · 32–48 px", classes: "font-heading text-heading-1", sample: "Diversão em cada detalhe" },
  { label: "H2 · 28–36 px", classes: "font-heading text-heading-2", sample: "Ideias para brincar" },
  { label: "H3 · 22–24 px", classes: "font-heading text-heading-3", sample: "Oficinas e invenções" },
  { label: "Corpo destaque · 18 px", classes: "text-lead", sample: "Um convite à imaginação." },
  { label: "Corpo · 16 px", classes: "text-body", sample: "Criação, expressão e brincadeiras em grupo." },
  { label: "UI · 14 px", classes: "text-ui", sample: "Selecionar atividade" },
  { label: "Auxiliar · 14 px", classes: "text-caption", sample: "Informação complementar." },
];

const spacing = [1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24];
const radii = [
  { label: "Campo · 8 px", shape: "rounded-field" },
  { label: "Botão · 12 px", shape: "rounded-button" },
  { label: "Cartão · 16 px", shape: "rounded-card" },
  { label: "Cartão · 24 px", shape: "rounded-card-lg" },
  { label: "Container · 32 px", shape: "rounded-panel" },
  { label: "Chip · pill", shape: "rounded-pill" },
];
const focusSurfaces = [
  { name: "creme", surface: "bg-surface-canvas" },
  { name: "branco", surface: "bg-surface-white" },
  { name: "azul", surface: "bg-surface-sky" },
  { name: "verde", surface: "bg-surface-mint" },
  { name: "amarelo", surface: "bg-surface-sun" },
  { name: "lilás", surface: "bg-surface-lilac" },
  { name: "rosa", surface: "bg-surface-rose" },
  { name: "pêssego", surface: "bg-surface-peach" },
];

export default function DesignSystemPage() {
  if (process.env.NODE_ENV !== "development") notFound();

  return (
    <main className="pb-16 font-body text-body wrap-anywhere">
      <header className="layout-full bg-brand-blue">
        <div className="layout-fluid flex items-center justify-between gap-4 py-8 sm:py-10">
          <div>
            <p className="text-ui font-bold tracking-wider uppercase">Diversão Sem Fio Kids · Design System</p>
            <h1 className="mt-2 font-heading text-display">Fundamentos visuais</h1>
            <p className="mt-2 text-lead">Guia de cores, tipografia, layout e interação.</p>
          </div>
          <svg aria-hidden="true" viewBox="0 0 220 150" className="hidden w-1/4 max-w-60 shrink-0 sm:block">
            <g transform="rotate(-12 110 75)" strokeLinecap="round" strokeWidth="5" fill="none">
              <circle cx="110" cy="75" r="48" fill="var(--color-brand-yellow)" />
              <path stroke="var(--color-brand-yellow)" d="M110 6v9m0 120v9M41 75h9m120 0h9M61 26l7 7m84 84 7 7M61 124l7-7m84-84 7-7" />
              <path stroke="currentColor" d="M95 65v6m30-6v6M99 84q11 14 22 0" />
              <path stroke="var(--color-brand-coral)" d="M81 79h6m46 0h6" />
            </g>
          </svg>
        </div>
      </header>

      <section className="layout-fluid mt-10" aria-labelledby="brand-title">
        <h2 id="brand-title" className="font-heading text-heading-2">Cores da marca</h2>
        <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {brand.map(([name, token]) => (
            <li key={token} className="rounded-card-lg bg-surface-white shadow-soft">
              <div aria-hidden="true" className="h-20 rounded-t-card-lg sm:h-28" style={{ backgroundColor: `var(--color-${token})` }} />
              <div className="flex flex-col px-4 py-3 xl:flex-row xl:items-baseline xl:justify-between">
                <span className="font-bold">{name}</span>
                <span className="text-ink-muted"><HexValue token={token} /></span>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="layout-fluid mt-(--section-space)" aria-labelledby="palette-title">
        <h2 id="palette-title" className="font-heading text-heading-2">Cores funcionais</h2>
        {palette.map(({ title, tokens }) => (
          <div key={title} className="mt-5">
            <h3 className="font-heading text-heading-3">{title}</h3>
            <ul className={`mt-3 ${styles.samples}`}>
              {tokens.map((token) => (
                <li key={token} className="min-w-0 rounded-card border border-border-subtle bg-surface-white p-3">
                  <div
                    aria-hidden="true"
                    className="mb-2 h-10 rounded-field border border-border-subtle"
                    style={{ backgroundColor: `var(--color-${token})` }}
                  />
                  <p className="text-ui wrap-anywhere">{token}</p>
                  <p className="text-ink-muted"><HexValue token={token} /></p>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div className="mt-6">
          <h3 className="font-heading text-heading-3">Estados semânticos</h3>
          <ul className={`mt-3 ${styles.samples}`}>
            {states.map(({ name, token, colors }) => (
              <li key={token} className={`rounded-card p-3 ${colors}`}>
                <p className="text-ui font-bold">{name}</p>
                <p><HexValue token={token} /> / <HexValue token={`${token}-bg`} /></p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="layout-fluid mt-(--section-space)" aria-labelledby="type-title">
        <h2 id="type-title" className="font-heading text-heading-2">Tipografia</h2>
        <p className="mt-2 text-ink-muted">Nerko One 400 para títulos e chamadas e Nunito Sans para texto e interface.</p>
        <dl className="mt-4 divide-y divide-border-subtle rounded-card-lg border border-border-subtle bg-surface-white px-4 sm:px-6">
          {typography.map(({ label, classes, sample }) => (
            <div key={label} className="grid gap-2 py-4 md:grid-cols-[10rem_minmax(0,1fr)] md:items-baseline">
              <dt className="text-ui text-ink-muted">{label}</dt>
              <dd className={`wrap-break-word ${classes}`}>{sample}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-(--section-space) space-y-3 text-center" aria-labelledby="width-title">
        <h2 id="width-title" className="font-heading text-heading-2">Larguras de conteúdo</h2>
        <p className="layout-full bg-surface-sky p-4"><strong>Largura total</strong> · Fundos e seções imersivas</p>
        <p className="layout-fluid rounded-card bg-surface-mint p-4"><strong>Fluido</strong> · Navegação e galerias com margens responsivas</p>
        <p className="layout-reading rounded-card bg-surface-sun p-4"><strong>Leitura</strong> · Até 65ch para manter as linhas de textos longos confortáveis em telas grandes.</p>
      </section>

      <section className="layout-fluid mt-(--section-space)" aria-labelledby="layout-title">
        <h2 id="layout-title" className="font-heading text-heading-2">Espaço e forma</h2>
        <h3 className="mt-5 font-heading text-heading-3">Espaçamentos</h3>
        <ul className={`mt-3 ${styles.samples}`}>
          {spacing.map((step) => (
            <li key={step} className="rounded-card border border-border-subtle bg-surface-white p-3 text-ui">
              <span aria-hidden="true" className="mb-2 block h-3 rounded-pill bg-surface-sky" style={{ width: `calc(var(--spacing) * ${step})`, maxWidth: "100%" }} />
              {step * 4} px
            </li>
          ))}
        </ul>
        <h3 className="mt-6 font-heading text-heading-3">Arredondamentos</h3>
        <ul className={`mt-3 ${styles.samples}`}>
          {radii.map(({ label, shape }) => (
            <li key={label} className={`flex min-h-16 items-center justify-center bg-surface-lilac px-3 py-2 text-center text-ui ${shape}`}>
              {label}
            </li>
          ))}
        </ul>
        <h3 className="mt-6 font-heading text-heading-3">Bordas</h3>
        <ul className="mt-3 grid gap-4 sm:grid-cols-2">
          <li className="rounded-field border border-border-subtle bg-surface-white p-4">Separador decorativo</li>
          <li className="rounded-field border border-border-control bg-surface-white p-4">Contorno de controle</li>
        </ul>
        <h3 className="mt-6 font-heading text-heading-3">Sombras</h3>
        <ul className="mt-3 grid gap-4 sm:grid-cols-2">
          <li className="rounded-card bg-surface-white p-4 text-ui shadow-soft">Leve</li>
          <li className="rounded-card bg-surface-white p-4 text-ui shadow-raised">Elevada</li>
        </ul>
      </section>

      <section className="layout-fluid mt-(--section-space)" aria-labelledby="focus-title">
        <h2 id="focus-title" className="font-heading text-heading-2">Interação, foco e movimento</h2>
        <p className="mt-2 max-w-[65ch] text-ink-muted">
          Use Tab para ver o anel de foco e Enter ou Espaço para abrir um exemplo. Passe o ponteiro
          para ver a transição. Com movimento reduzido, a mudança de cor é imediata.
        </p>
        <button disabled className="mt-4 rounded-button bg-status-disabled-bg px-4 py-3 text-ui text-status-disabled">
          Ação desabilitada
        </button>
        <ul className={`mt-4 ${styles.samples}`}>
          {focusSurfaces.map(({ name, surface }) => (
            <li key={name} className={`rounded-card border border-border-subtle p-3 ${surface}`}>
              <details>
                <summary className={`min-h-11 cursor-pointer rounded-button bg-action-primary px-3 py-3 text-ui text-surface-white ${styles.interactive}`}>
                  Fundo {name}
                </summary>
                <p className="mt-2 text-ui">Exemplo aberto.</p>
              </details>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
