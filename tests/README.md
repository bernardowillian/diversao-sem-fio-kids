# Testes

O [smoke test da fundação](fundacao.test.mjs) usa o executor nativo do Node.js. Consulta `/` e verifica HTTP 200, resposta HTML, idioma, título, aviso de desenvolvimento e diretiva de indexação. Também verifica HTTP 200, tipo de conteúdo e assinatura do favicon local.

1. Em um terminal, execute `npm run dev`. Para testar o build otimizado, execute `npm run build` e depois `npm start`.
2. Em outro terminal, na raiz do repositório, execute `npm test`.

O endereço padrão é `http://127.0.0.1:3000`. Para usar outra porta, inicie o servidor com `-- --port 3001` e configure `TEST_BASE_URL=http://127.0.0.1:3001` no terminal de teste. No PowerShell, use `$env:TEST_BASE_URL = "http://127.0.0.1:3001"`.

Os critérios de produto continuam em [critérios de aceitação](../docs/desenvolvimento/criterios-de-aceitacao.md).
