/*
 * Desenhos originais e provisórios do caderno. As ilustrações de materiais/
 * seguem sem licença informada. Nenhuma fotografia: as molduras guardam o lugar
 * que as fotos autorizadas ocuparão na HERO-02.
 */
import styles from "./hero.module.css";

const ink = "var(--color-ink-default)";
const brand = (name: string) => `var(--color-brand-${name})`;

export function Balloon({ color }: { color: string }) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 60 130" overflow="visible" className="block h-auto w-full">
      <path d="M30 76c-10 14 11 20 0 34s4 14 1 20" fill="none" stroke={ink} strokeWidth="1.6" strokeLinecap="round" />
      <path d="M30 3C13 3 4 17 4 33c0 20 16 39 26 39s26-19 26-39C56 17 47 3 30 3Z" fill={brand(color)} stroke={ink} strokeWidth="2" />
      <path d="m30 72-6 7h12Z" fill={brand(color)} stroke={ink} strokeWidth="2" strokeLinejoin="round" />
      <path d="M14 30c0-9 5-15 12-17" fill="none" stroke="var(--color-surface-white)" strokeWidth="4.5" strokeLinecap="round" />
    </svg>
  );
}

export function Cloud() {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 80 46" overflow="visible" className="block h-auto w-full">
      <path
        d="M18 42C8 42 3 36 3 30s5-11 12-11c1-10 9-15 17-15 7 0 13 4 15 10 2-2 5-3 8-3 7 0 12 5 12 12 6 0 10 4 10 9s-5 10-11 10Z"
        fill="var(--color-surface-white)"
        stroke={ink}
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Star({ color }: { color: string }) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 48 48" overflow="visible" className="block h-auto w-full">
      <path data-star-fill d="m24 4 6 13 14 2-10 10 3 15-13-7-13 7 3-15L4 19l14-2Z" fill={brand(color)} />
      <path data-draw d="m23 5 7 12 14 1-10 11 2 15-12-8-13 8 3-15L3 19l15-1 7-15" fill="none" stroke={ink} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Scribble({ d, color }: { d: string; color: string }) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 120 60" overflow="visible" className="block h-auto w-full">
      <path data-draw d={d} fill="none" stroke={color} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const flagColors = ["coral", "yellow", "blue", "pink", "green", "lilac"];

/** Bandeirolas: cada metade é um arco, para os triângulos não deformarem na largura. */
export function Bunting({ mirrored = false }: { mirrored?: boolean }) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 300 70" overflow="visible" className={`block h-auto w-full ${mirrored ? "-scale-x-100" : ""}`}>
      <path data-draw d="M-6 4C70 50 190 58 306 16" fill="none" stroke={ink} strokeWidth="2" strokeLinecap="round" />
      {flagColors.map((color, index) => {
        const t = (index + 0.6) / 6.6;
        const u = 1 - t;
        const x = u ** 3 * -6 + 3 * u * u * t * 70 + 3 * u * t * t * 190 + t ** 3 * 306;
        const y = u ** 3 * 4 + 3 * u * u * t * 50 + 3 * u * t * t * 58 + t ** 3 * 16;
        const angle = [21, 13, 7, 0, -8, -15][index];
        return (
          <g key={color} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${angle})`}>
            <path data-flag d="M-15 0H15L1 30Z" fill={brand(color)} stroke={ink} strokeWidth="1.8" strokeLinejoin="round" />
          </g>
        );
      })}
    </svg>
  );
}

const drawing = { fill: "none", stroke: ink, strokeWidth: 3, strokeLinecap: "round", strokeLinejoin: "round" } as const;

function Kite() {
  return (
    <g {...drawing}>
      <path d="M60 10 90 42 58 80 30 40Z" fill={brand("coral")} />
      <path d="M60 10 58 80M30 40l60 2" />
      <path d="M58 80c-4 14 20 8 14 22s14 6 20 12" />
      <path d="m66 90-8 8 2-12ZM80 108l10-6-2 12Z" fill={brand("yellow")} />
    </g>
  );
}

function Palette() {
  return (
    <g {...drawing}>
      <path d="M58 24c-28 0-46 20-44 42 2 24 30 38 52 30 10-4 2-14 10-20s30 4 30-20c0-20-22-32-48-32Z" fill={brand("yellow")} />
      {[["coral", 36, 56], ["blue", 56, 42], ["pink", 80, 46], ["green", 40, 78]].map(([color, cx, cy]) => (
        <circle key={color} cx={cx} cy={cy} r="7" fill={brand(String(color))} />
      ))}
      <path d="m70 108 36-52" strokeWidth="6" />
      <path d="M106 56c-2-10 4-16 10-18 1 8-1 16-10 18Z" fill={brand("lilac")} />
    </g>
  );
}

function Bubbles() {
  return (
    <g {...drawing}>
      <circle cx="42" cy="44" r="24" fill={brand("blue")} />
      <circle cx="86" cy="68" r="17" fill={brand("lilac")} />
      <circle cx="78" cy="28" r="10" fill={brand("pink")} />
      <circle cx="40" cy="92" r="11" fill={brand("green")} />
      <path d="M30 38c2-7 7-10 12-11M78 64c1-5 4-7 8-8" stroke="var(--color-surface-white)" strokeWidth="4" />
    </g>
  );
}

function PartyHat() {
  return (
    <g {...drawing}>
      <path d="M60 24 92 100c-20 8-44 8-64 0Z" fill={brand("lilac")} />
      <path d="M46 57c10 6 20 6 28 0M36 80c16 10 32 10 48 0" stroke={brand("yellow")} strokeWidth="7" />
      <circle cx="60" cy="18" r="9" fill={brand("pink")} />
      <path d="m14 40 8 6M104 36l-9 8M18 70l-8 2M104 72l9 3" stroke={brand("coral")} strokeWidth="5" />
    </g>
  );
}

const cards = [
  { art: <Kite />, caption: "brincar", paper: "var(--color-surface-sun)", tape: "pink", tilt: "-rotate-6", shape: "" },
  { art: <Palette />, caption: "criar", paper: "var(--color-surface-mint)", tape: "blue", tilt: "rotate-3 md:translate-y-5", shape: styles.organic },
  { art: <Bubbles />, caption: "imaginar", paper: "var(--color-surface-lilac)", tape: "yellow", tilt: "-rotate-2", shape: styles.organic },
  { art: <PartyHat />, caption: "celebrar", paper: "var(--color-surface-rose)", tape: "green", tilt: "rotate-6 md:translate-y-4", shape: "" },
];

export function Collage() {
  return (
    <ul aria-hidden="true" className={styles.collage}>
      {cards.map(({ art, caption, paper, tape, tilt, shape }) => (
        <li key={caption} data-card>
          <div className={tilt}>
            <div data-wiggle className={styles.polaroid}>
              <span className={styles.tape} style={{ background: brand(tape) }} />
              <div className={`${styles.photo} ${shape}`} style={{ background: paper }}>
                <svg focusable="false" viewBox="0 0 120 120" className="block size-full">
                  {art}
                </svg>
              </div>
              <p className="pt-1 text-center font-heading text-[clamp(1.25rem,1rem+1vw,1.75rem)] leading-tight">{caption}</p>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
