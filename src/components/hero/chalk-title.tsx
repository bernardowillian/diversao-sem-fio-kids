import styles from "./hero.module.css";
import { brandName, paletteColor, paletteSize, words } from "./glyphs";

const indexes = Array.from({ length: paletteSize }, (_, index) => index);

/* Cera sobre papel: o grão é fixo na folha, por isso um padrão e não um filtro. */
function Textures() {
  return (
    <svg aria-hidden="true" width="0" height="0" className="absolute">
      <defs>
        {indexes.map((index) => (
          <g key={index}>
            <pattern id={`wax-${index}`} width="23" height="19" patternUnits="userSpaceOnUse">
              <rect width="23" height="19" fill={paletteColor(index)} />
              <path
                d="M2 3l2-1M11 2l1.5 1M18 6l2.5-1M6 9l1 .8M14 12l2.5-1.2M3 15l2-.6M20 16l1 1M9 17l1.6-.6"
                stroke="var(--color-surface-canvas)"
                strokeWidth="1.3"
                strokeLinecap="round"
                opacity=".75"
              />
              <path d="M7 4h.1M16 3h.1M21 11h.1M9 13h.1M1 10h.1M17 17h.1" stroke="var(--color-ink-default)" strokeWidth="1.2" strokeLinecap="round" opacity=".22" />
            </pattern>
            {/* Falhas do papel que o giz não cobre, por cima do risco. */}
            <pattern id={`grain-${index}`} width="17" height="13" patternUnits="userSpaceOnUse" patternTransform={`rotate(${-34 + index * 3})`}>
              <path
                d="M1 2h2.6M8 1h.1M12 4h3.4M4 6h.1M7 8h2M15 9h.1M2 11h3M11 11h.1M10 6h.1M14 1h1"
                stroke="var(--color-surface-canvas)"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </pattern>
            <pattern id={`dust-${index}`} width="13" height="11" patternUnits="userSpaceOnUse">
              <g fill={paletteColor(index)}>
                <circle cx="2" cy="2" r="1.3" />
                <circle cx="8" cy="4" r=".9" />
                <circle cx="5" cy="9" r="1.1" />
                <circle cx="11" cy="9" r=".7" />
              </g>
            </pattern>
          </g>
        ))}
      </defs>
    </svg>
  );
}

function Crayon() {
  return (
    <g data-crayon style={{ display: "none" }}>
      <g transform="rotate(38)" stroke="var(--color-ink-default)" strokeWidth="2" strokeLinejoin="round">
        <path data-crayon-tip d="M0 0L-7 -16H7Z" />
        <path data-crayon-body d="M-10 -16H10V-62Q10 -67 5 -67H-5Q-10 -67 -10 -62Z" />
        <path d="M-10 -26H10M-10 -54H10" fill="none" />
        <ellipse cx="0" cy="-40" rx="6" ry="9" fill="var(--color-surface-white)" />
      </g>
    </g>
  );
}

/** O nome em giz. O título lido por leitores de tela é o texto; o desenho é decoração. */
export function ChalkTitle() {
  return (
    <h1 className={styles.title}>
      <span className="sr-only">{brandName}</span>
      <Textures />
      <span aria-hidden="true" className={styles.words}>
        {words.map((word) => (
          <svg
            key={word.text}
            data-word
            focusable="false"
            viewBox={`-16 -122 ${word.width + 32} 144`}
            overflow="visible"
            className={styles.word}
            style={{ width: `calc(var(--u) * ${word.width + 32})` }}
          >
            {word.letters.map((letter, index) => (
              <g key={index} transform={`translate(${letter.x} ${letter.y.toFixed(2)}) rotate(${letter.tilt.toFixed(2)} 25 -40)`}>
                {letter.strokes.map((d) => (
                  <g key={d} data-stroke={letter.colorIndex} className={styles.stroke} fill="none" strokeLinecap="round" strokeLinejoin="round">
                    <path d={d} transform="translate(2.5 3.5)" strokeWidth="15" style={{ stroke: `color-mix(in srgb, ${letter.color} 42%, var(--color-ink-default))` }} />
                    <path d={d} stroke={`url(#dust-${letter.colorIndex})`} strokeWidth="19" />
                    <path data-core d={d} stroke={`url(#wax-${letter.colorIndex})`} strokeWidth="13" />
                    <path d={d} stroke={`url(#grain-${letter.colorIndex})`} strokeWidth="11.5" />
                    {/* Segunda passada, fina e deslocada, como quem reforça a letra. */}
                    <path d={d} transform="translate(4.5 -3.5) rotate(.6)" strokeWidth="1.8" opacity=".75" style={{ stroke: letter.color }} />
                  </g>
                ))}
              </g>
            ))}
            <g data-dust>
              {Array.from({ length: 10 }, (_, index) => (
                <circle key={index} cx="0" cy="0" r={1.4 + (index % 3) * 0.7} opacity="0" />
              ))}
            </g>
            <Crayon />
          </svg>
        ))}
      </span>
    </h1>
  );
}
