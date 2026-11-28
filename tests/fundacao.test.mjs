import { strict as assert } from "node:assert";
import { env } from "node:process";
import { test } from "node:test";
import { URL } from "node:url";

const baseUrl = env.TEST_BASE_URL ?? "http://127.0.0.1:3000";

test("a rota raiz serve a página temporária em pt-BR", async () => {
  const response = await globalThis.fetch(new URL("/", baseUrl), {
    signal: globalThis.AbortSignal.timeout(15_000),
  });

  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/);

  const html = await response.text();
  assert.match(html, /<html\b[^>]*\blang="pt-BR"/);
  assert.match(html, /<title>Diversão Sem Fio Kids<\/title>/);
  assert.match(html, /<main\b[^>]*>\s*<h1\b[^>]*>Diversão Sem Fio Kids<\/h1>/);
  assert.match(html, /<p\b[^>]*>Ambiente de desenvolvimento<\/p>/);
  assert.match(html, /<meta name="robots" content="noindex, nofollow"/);
});

test("o favicon provisório é local e retorna um ícone ICO", async () => {
  const response = await globalThis.fetch(new URL("/favicon.ico", baseUrl), {
    signal: globalThis.AbortSignal.timeout(15_000),
  });

  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^image\/(?:x-icon|vnd\.microsoft\.icon)\b/);
  const icon = new DataView(await response.arrayBuffer());
  assert.equal(icon.getUint32(0, false), 0x00000100);
  assert.ok(icon.getUint16(4, true) > 0);
});
