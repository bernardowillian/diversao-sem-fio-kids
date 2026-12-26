import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import { env } from "node:process";
import { test } from "node:test";
import { URL } from "node:url";
import postcss from "postcss";

const css = postcss.parse(readFileSync(new URL("../src/app/globals.css", import.meta.url), "utf8"));
const tokens = new Map();
css.walkDecls(/^--color-/, ({ prop, value }) => tokens.set(prop, value));

function color(token) {
  const value = tokens.get(`--color-${token}`);
  const alias = value?.match(/^var\(--color-([\w-]+)\)$/);
  if (alias) return color(alias[1]);
  assert.match(value ?? "", /^#[\da-f]{6}$/i, `Valor HEX ausente no token ${token}`);
  return value;
}

function luminance(hex) {
  const [red, green, blue] = hex.slice(1).match(/../g).map((channel) => {
    const srgb = Number.parseInt(channel, 16) / 255;
    return srgb <= 0.04045 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

const surfaces = ["canvas", "white", "sky", "mint", "sun", "lilac", "rose", "peach"];
const statuses = ["success", "warning", "danger", "unknown", "disabled"];
const actions = ["primary", "hover", "whatsapp"];
const contrasts = [
  ...["blue", "green", "yellow", "pink", "lilac"].map((name) => ["ink-default", `brand-${name}`, 4.5]),
  ...surfaces.flatMap((name) => [
    ["ink-default", `surface-${name}`, 4.5],
    ["ink-muted", `surface-${name}`, 4.5],
    ["focus-ring", `surface-${name}`, 3],
    ["action-primary", `surface-${name}`, 3],
    ["action-hover", `surface-${name}`, 3],
  ]),
  ...statuses.map((name) => [`status-${name}`, `status-${name}-bg`, 4.5]),
  ...actions.map((name) => ["surface-white", `action-${name}`, 4.5]),
  ["border-control", "surface-white", 3],
  ["border-control", "surface-canvas", 3],
  ["ink-default", "brand-coral", 3],
  ["surface-white", "brand-coral", 3],
];

test("os pares fundamentais atingem o contraste WCAG aplicável", () => {
  for (const [foreground, background, minimum] of contrasts) {
    const [dark, light] = [luminance(color(foreground)), luminance(color(background))].sort((a, b) => a - b);
    const ratio = (light + 0.05) / (dark + 0.05);
    assert.ok(ratio >= minimum, `${foreground} / ${background}: ${ratio.toFixed(2)}:1 (< ${minimum}:1)`);
  }
});

test("a prévia visual responde apenas no modo de desenvolvimento", async () => {
  const baseUrl = env.TEST_BASE_URL ?? "http://127.0.0.1:3000";
  const development = env.TEST_SERVER_MODE === "development";
  const response = await globalThis.fetch(new URL("/design-system", baseUrl), {
    signal: globalThis.AbortSignal.timeout(15_000),
  });

  assert.equal(response.status, development ? 200 : 404);
  const html = await response.text();
  if (development) {
    assert.match(html, /<h1\b[^>]*>Fundamentos visuais<\/h1>/);
    assert.match(html, /<meta name="robots" content="noindex, nofollow"/);
  } else {
    assert.doesNotMatch(html, /<h1\b[^>]*>Fundamentos visuais<\/h1>/);
  }
});
