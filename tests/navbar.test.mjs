import { strict as assert } from "node:assert";
import { env } from "node:process";
import { test } from "node:test";
import { URL } from "node:url";

const baseUrl = env.TEST_BASE_URL ?? "http://127.0.0.1:3000";

test("a navbar entrega os destinos previstos, o salto de conteúdo e o CTA", async () => {
  const response = await globalThis.fetch(new URL("/", baseUrl), {
    signal: globalThis.AbortSignal.timeout(15_000),
  });
  const html = await response.text();
  const header = html.match(/<header\b[\s\S]*?<\/header>/)?.[0] ?? "";

  assert.match(html, /<a href="#conteudo"[^>]*>Pular para o conteúdo<\/a>/);
  assert.match(header, /<nav aria-label="Navegação principal"/);
  for (const href of ["/", "/#quem-somos", "/#experiencias", "/pacotes", "/galeria", "/agenda", "/contato"]) {
    assert.ok(header.includes(`href="${href}"`), `destino ausente: ${href}`);
  }
  assert.match(header, /aria-current="page"[^>]*href="\/"/);
  assert.match(header, /aria-label="Abrir menu"/);
  assert.match(header, /Solicitar/);
  assert.match(header, /aria-label="Pausar animações decorativas"/);
  assert.ok(header.includes('href="https://www.instagram.com/diversaosemfio.kids/"'), "Instagram ausente");
  assert.ok(header.includes('href="https://wa.me/5534988300328"'), "WhatsApp ausente");
  // Número confirmado (D44); o CTA abre a conversa com mensagem editável.
  assert.match(header, /href="https:\/\/wa\.me\/5534988300328\?text=[^"]+"/);
});
