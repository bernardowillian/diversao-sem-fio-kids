import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { HexValue } from "./hex-value";
import styles from "./preview.module.css";

export const metadata: Metadata = {
  title: "Fundamentos do Design System | Diversão Sem Fio Kids",
};

const palette = [
  {
    title: "Marca e ações",
    tokens: ["brand-coral", "action-primary", "action-hover", "action-whatsapp"],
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
    <main className="layout-content py-8 font-body text-body sm:py-12">
      <header className="rounded-panel bg-surface-sky p-6 sm:p-10">
        <p className="text-ui text-ink-muted">Diversão Sem Fio Kids · Prévia de desenvolvimento</p>
        <h1 className="mt-3 font-heading text-display wrap-break-word">Fundamentos visuais</h1>
        <p className="mt-3 max-w-[55ch] text-lead">
          Cores, tipografia e estilos que orientam a construção da vitrine e do painel.
        </p>
        <div aria-hidden="true" className="mt-6 flex flex-wrap gap-2">
          {["bg-brand-coral", "bg-surface-sun", "bg-surface-mint", "bg-surface-lilac", "bg-surface-rose", "bg-surface-peach"].map((color) => (
            <span key={color} className={`h-3 w-8 rounded-pill ${color}`} />
          ))}
        </div>
      </header>

      <section className="mt-(--section-space)" aria-labelledby="palette-title">
        <h2 id="palette-title" className="font-heading text-heading-2">Paleta</h2>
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

      <section className="mt-(--section-space)" aria-labelledby="type-title">
        <h2 id="type-title" className="font-heading text-heading-2">Tipografia</h2>
        <p className="mt-2 text-ink-muted">Baloo 2 para títulos e Nunito Sans para texto e interface.</p>
        <dl className="mt-4 divide-y divide-border-subtle rounded-card-lg border border-border-subtle bg-surface-white px-4 sm:px-6">
          {typography.map(({ label, classes, sample }) => (
            <div key={label} className="grid gap-2 py-4 md:grid-cols-[10rem_minmax(0,1fr)] md:items-baseline">
              <dt className="text-ui text-ink-muted">{label}</dt>
              <dd className={`wrap-break-word ${classes}`}>{sample}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-(--section-space)" aria-labelledby="layout-title">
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
        <h3 className="mt-6 font-heading text-heading-3">Sombras</h3>
        <ul className="mt-3 grid gap-4 sm:grid-cols-2">
          <li className="rounded-card bg-surface-white p-4 text-ui shadow-soft">Leve</li>
          <li className="rounded-card bg-surface-white p-4 text-ui shadow-raised">Elevada</li>
        </ul>
      </section>

      <section className="mt-(--section-space)" aria-labelledby="focus-title">
        <h2 id="focus-title" className="font-heading text-heading-2">Foco e movimento</h2>
        <p className="mt-2 max-w-[65ch] text-ink-muted">
          Use Tab para ver o anel de foco e Enter ou Espaço para abrir um exemplo. Passe o ponteiro
          para ver a transição. Com movimento reduzido, a mudança de cor é imediata.
        </p>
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
