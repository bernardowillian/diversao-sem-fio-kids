/*
 * Alfabeto próprio de um traço só, para o nome parecer escrito à mão: cada
 * caminho é o centro de um traço, na ordem em que a mão o faria.
 * Linha de base em y=0, altura-x em -60 e maiúsculas em -100.
 */
type Glyph = { width: number; strokes: string[] };

const bowl = "M40 -48C34 -62 8 -64 7 -32C6 0 30 6 40 -14";
const o = "M30 -59C14 -60 6 -46 6 -30C6 -12 15 -1 27 -1C40 -1 47 -14 47 -31C47 -48 40 -59 26 -58";
const aStem = "M41 -59C40 -40 39 -18 43 -6C44 -2 47 -1 50 -4";

const glyphs: Record<string, Glyph> = {
  D: { width: 70, strokes: ["M12 -98C11 -68 11 -34 12 -2", "M10 -96C46 -106 68 -80 66 -50C64 -18 42 2 9 -2"] },
  F: { width: 52, strokes: ["M12 -98C11 -66 11 -32 12 -2", "M10 -97C24 -99 38 -99 50 -101", "M12 -53C22 -54 32 -54 40 -55"] },
  K: { width: 60, strokes: ["M11 -99C12 -68 11 -34 12 -2", "M52 -97C40 -80 26 -63 13 -50", "M25 -61C34 -42 45 -20 57 -2"] },
  S: { width: 58, strokes: ["M50 -88C42 -104 10 -104 10 -77C10 -50 52 -54 52 -27C52 2 18 7 6 -14"] },
  a: { width: 52, strokes: [bowl, aStem] },
  ã: { width: 52, strokes: [bowl, aStem, "M11 -75C16 -87 23 -81 28 -78C33 -75 39 -75 43 -85"] },
  d: { width: 52, strokes: [bowl, "M42 -102C40 -72 39 -30 43 -6C44 -2 47 -1 50 -4"] },
  e: { width: 48, strokes: ["M8 -30C20 -31 32 -31 43 -34C43 -50 35 -60 24 -59C11 -58 6 -45 6 -30C7 -12 16 -1 28 -1C35 -1 40 -4 44 -9"] },
  i: { width: 22, strokes: ["M11 -58C10 -38 10 -18 12 -2", "M11 -81L12 -79"] },
  m: { width: 68, strokes: ["M8 -58C9 -40 8 -20 9 -2", "M9 -40C14 -56 33 -67 34 -44C35 -30 34 -14 35 -2", "M35 -40C41 -56 60 -67 61 -43C62 -30 61 -14 62 -2"] },
  o: { width: 52, strokes: [o] },
  r: { width: 36, strokes: ["M9 -58C10 -40 9 -20 10 -2", "M10 -37C14 -52 24 -62 34 -55"] },
  s: { width: 42, strokes: ["M36 -51C28 -63 8 -61 8 -46C8 -32 37 -34 37 -17C37 -1 15 3 5 -9"] },
  v: { width: 50, strokes: ["M5 -57C12 -39 18 -19 25 -2C32 -18 39 -40 46 -58"] },
};

const colors = ["coral", "pink", "yellow", "green", "blue", "lilac"].map((name) => `var(--color-brand-${name})`);

/** Ruído fixo (igual no servidor e no navegador) para o traço tremer como à mão. */
const noise = (seed: number) => {
  const value = Math.sin(seed * 12.9898) * 43758.5453;
  return value - Math.floor(value) - 0.5;
};

export type Letter = { color: string; colorIndex: number; x: number; y: number; tilt: number; strokes: string[] };
export type Word = { text: string; width: number; letters: Letter[] };

function buildWords(name: string): Word[] {
  let count = 0;
  return name.split(" ").map((text) => {
    let x = 0;
    const letters = [...text].map((char) => {
      const index = count++;
      const glyph = glyphs[char];
      let seed = index * 31;
      const strokes = glyph.strokes.map((d) =>
        d.replace(/-?\d+/g, (value) => (Number(value) + noise(++seed) * 2.2).toFixed(1)),
      );
      const colorIndex = index % colors.length;
      const letter = { color: colors[colorIndex], colorIndex, x, y: noise(index + 7) * 7, tilt: noise(index + 3) * 7, strokes };
      x += glyph.width + 12;
      return letter;
    });
    return { text, width: x - 12, letters };
  });
}

export const brandName = "Diversão Sem Fio Kids";
export const words = buildWords(brandName);
export const paletteSize = colors.length;
export const paletteColor = (index: number) => colors[index];
