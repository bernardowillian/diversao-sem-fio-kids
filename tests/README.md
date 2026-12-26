# Testes

O [smoke test da fundação](fundacao.test.mjs) usa o executor nativo do Node.js. Consulta `/` e verifica HTTP 200, resposta HTML, idioma, título e diretiva de indexação. Confere que o nome é o único H1, em texto. Também verifica HTTP 200, tipo de conteúdo e assinatura do favicon local.

Os [testes da Navbar](navbar.test.mjs) conferem no HTML os destinos, o salto para o conteúdo, o botão do menu os links de Instagram e WhatsApp e o destino do CTA. Menu, teclado, responsividade e movimento são verificados no navegador, fora da suíte.

Os [testes do Design System](design-system.test.mjs) leem os tokens CSS para calcular contraste pela luminância relativa WCAG e verificam por HTTP o status da prévia.

1. Em um terminal, execute `npm run build` e depois `npm start`.
2. Em outro terminal, na raiz do repositório, execute `npm test`. A suíte espera HTTP 404 em `/design-system`, como na CI.
3. Para verificar o modo de desenvolvimento, inicie `npm run dev` e rode `TEST_SERVER_MODE=development npm test`. No PowerShell, use `$env:TEST_SERVER_MODE = "development"` antes de `npm test`. Remova a variável antes do teste de produção com `Remove-Item Env:TEST_SERVER_MODE`.

O endereço padrão é `http://127.0.0.1:3000`. Para usar outra porta, inicie o servidor com `-- --port 3001` e configure `TEST_BASE_URL=http://127.0.0.1:3001` no terminal de teste. No PowerShell, use `$env:TEST_BASE_URL = "http://127.0.0.1:3001"`.

Os critérios de produto continuam em [requisitos e aceite](../docs/produto/requisitos-e-aceite.md).
