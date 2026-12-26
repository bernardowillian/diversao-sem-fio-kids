# Acompanhamento

Fonte canônica do estado, das próximas ações e das pendências. Atualizado em 26/12/2026. Confirme branches, PRs e CI no GitHub antes de agir.

## Estado das entregas

| Entrega | Estado | Evidência |
|---|---|---|
| Design inicial | 42/42 pranchas aprovadas visualmente; 10 importações no Figma confirmadas | [Inventário](design/inventario-de-telas.md) |
| C01-T01, fundação técnica | Concluída, homologada e integrada | [PR #1](https://github.com/bernardowillian/diversao-sem-fio-kids/pull/1), merge `ce88f96` |
| C02-T01, fundamentos visuais | Revisada, homologada e integrada | [PR #2](https://github.com/bernardowillian/diversao-sem-fio-kids/pull/2), SHA `98b0046`, merge `7fdc5d2` |
| ORG-01A, inventário e plano documental | Concluída e aprovada pelo mantenedor | Resultado aplicado na ORG-01B |
| ORG-01B, reorganização documental | Revisada, autorizada e integrada; CI posterior ao merge aprovada | [PR #3](https://github.com/bernardowillian/diversao-sem-fio-kids/pull/3), merge `7f388b53bbaaf31364c800edcf5e0bdfc7a293fb`, [CI](https://github.com/bernardowillian/diversao-sem-fio-kids/actions/runs/51680010797) |
| ORG-01C, materiais e referências | Integrada com homologação parcial | [PR #4](https://github.com/bernardowillian/diversao-sem-fio-kids/pull/4), merge `89af9a4f7013c8a9fd7bb6e4b1307a407824fde0`, [inventário](../materiais/README.md) |
| Migração das fontes do ChatGPT | Concluída conforme confirmação do mantenedor em 24/12/2026 | [Protocolo de continuidade](PROTOCOLO_CONTINUIDADE.md) para inicialização e GitHub como fonte oficial |
| SEC-01 | Investigação concluída, homologada e integrada | [PR #5](https://github.com/bernardowillian/diversao-sem-fio-kids/pull/5), SHA homologado `7f80e3dbfe150938b3cb3cb17ff03167e65984bb`, merge `b264074eeb17b534c044c97d4b07060fabb527e8` |
| SEC-02A | Revisada, homologada e integrada em 26/12/2026 | [PR #6](https://github.com/bernardowillian/diversao-sem-fio-kids/pull/6), SHA homologado `97a5c1e752328205ce526174c5a43093d63a5ba2`, merge `a663f8c378a76d0c705905f674c8170d32165b66`, [resultados](arquitetura/seguranca.md#sec-02a) |
| SEC-02B | Revisada, homologada e integrada em 26/12/2026 | [PR #7](https://github.com/bernardowillian/diversao-sem-fio-kids/pull/7), SHA homologado `e5ef34704a5b6da0358525f1e0bc754a855591a1`, merge `91efdcb904cabe547ad403c92425e391457bb878`, [diagnóstico](arquitetura/seguranca.md#sec-02b) |
| SEC-02C | Homologada e integrada em 26/12/2026 | [PR #8](https://github.com/bernardowillian/diversao-sem-fio-kids/pull/8), SHA homologado `e734718`, merge `6df718e`, [avisos](arquitetura/seguranca.md#sec-02c) |
| SEC-03 | Integrada, preparação Linux encerrada (D41) | [PR #9](https://github.com/bernardowillian/diversao-sem-fio-kids/pull/9), merge `44f5b88`, [resultados e roteiro](arquitetura/seguranca.md#sec-03) |
| DS-01 | Homologada e integrada | [PR #10](https://github.com/bernardowillian/diversao-sem-fio-kids/pull/10), merge `82c249f`, [fundamentos](design/design-system.md#16-fundamentos-do-design-system-em-código) |
| NAV-01 | Homologada e integrada (D45) | [PR #11](https://github.com/bernardowillian/diversao-sem-fio-kids/pull/11), SHA `05ae24c`, merge `f0a4c8d3904cd1ad3433f68377bcba48e55ec565`, [Navbar](design/design-system.md#18-navbar-nav-01) |
| HERO-01 | Implementada, homologação pendente | [Hero](design/design-system.md#19-hero-hero-01) |

A homologação da ORG-01C foi parcial. A PR registra conferência das 25 páginas e dos 15 preços e testes dos protótipos em cópias sem `sandbox`. Essas verificações técnicas não comprovam homologação humana integral. O PDF otimizado perdeu as tags de acessibilidade e os protótipos não passaram por auditoria de acessibilidade. A divulgação das fotos no repositório é pública e cópias podem persistir após remoção (D37 e D39).

Aprovação visual não equivale a aprovação comercial. O código atual tem a Navbar e a primeira versão da Hero em `/`, além da prévia `/design-system`, disponível só em desenvolvimento. Nenhum requisito funcional do MVP foi concluído.

Detalhes das verificações da C01-T01 e da C02-T01: [controle histórico](historico/controle-de-desenvolvimento.md).

### CI

Consultada em 26/12/2026, com conclusão `success`:

- [`main` após a integração da PR #11](https://github.com/bernardowillian/diversao-sem-fio-kids/actions/runs/52015849092), SHA `f0a4c8d`.
- [PR #9 antes do merge](https://github.com/bernardowillian/diversao-sem-fio-kids/actions/runs/51965543297) e [`main` após o merge](https://github.com/bernardowillian/diversao-sem-fio-kids/actions/runs/52000765355).
- [PR #8 antes do merge](https://github.com/bernardowillian/diversao-sem-fio-kids/actions/runs/51962860039) e [`main` após o merge](https://github.com/bernardowillian/diversao-sem-fio-kids/actions/runs/51964509910).
- [PR #7 antes do merge](https://github.com/bernardowillian/diversao-sem-fio-kids/actions/runs/51960245919) e [`main` após o merge](https://github.com/bernardowillian/diversao-sem-fio-kids/actions/runs/51961723264).
- [PR #6 antes do merge](https://github.com/bernardowillian/diversao-sem-fio-kids/actions/runs/51698791749) e [`main` após o merge](https://github.com/bernardowillian/diversao-sem-fio-kids/actions/runs/51958750815).
- [`main` após a integração da PR #5](https://github.com/bernardowillian/diversao-sem-fio-kids/actions/runs/51688254976), SHA `b264074`.
- [PR #4](https://github.com/bernardowillian/diversao-sem-fio-kids/actions/runs/51682493678), SHA `dedcd9e`, e [`main` após o merge](https://github.com/bernardowillian/diversao-sem-fio-kids/actions/runs/51683887258), SHA `89af9a4`.
- [`main` após a integração da PR #3](https://github.com/bernardowillian/diversao-sem-fio-kids/actions/runs/51680010797), SHA `7f388b5`.
- [`main` após a integração da PR #2](https://github.com/bernardowillian/diversao-sem-fio-kids/actions/runs/51676265805), SHA `7fdc5d2`.

Histórico: antes, a execução na `main` havia falhado sem iniciar o job, com aviso do GitHub de falha de pagamento ou limite de gastos. A causa da resolução não foi verificada.

## Próximas ações

1. Revisar e homologar a HERO-01, incluindo o navegador do Instagram em aparelho real.
2. HERO-02 (fotografias autorizadas nas molduras), quando autorizada. O Footer vem depois da Hero (D45).

A continuidade controlada em Linux dispensa a validação Windows da SEC-02D. A D41 não autoriza deploy nem aceitação irrestrita dos riscos.

Cada tarefa depende de autorização.

## Pendências e riscos

| Item | Situação |
|---|---|
| Dependências | Os dois alertas da SEC-01 ficaram ausentes na auditoria da [SEC-02A](arquitetura/seguranca.md#sec-02a). A cópia incorporada ao Next.js permanece igual até 16.5.3 nas versões examinadas. [SEC-02B](arquitetura/seguranca.md#sec-02b) com riscos residuais sob acompanhamento (D41). A [SEC-03](arquitetura/seguranca.md#sec-03) cobre os oito avisos da SEC-02C com Next.js 16.5.3 na main |
| Validações comerciais | Abertas: [perguntas à proprietária](produto/visao-e-escopo.md#24-questões-a-validar-com-a-proprietária) |
| Acessibilidade e desempenho | Auditoria WCAG ampla, navegador do Instagram em aparelho real e peso da home dependem das telas de produto |
| CI e hardening | Avaliar fixação das Actions por SHA e cache |
| Navbar | Falta o logotipo original. `/pacotes`, `/galeria`, `/agenda`, `/contato` e as âncoras ainda não existem |
| Licenças de ilustrações, fotos de produtos e elementos do Canva | Autoria e termos não informados; confirmar antes de usar no site ([inventário](../materiais/README.md)) |
| Hospedagem comercial | Adiada para a etapa final (D24) |
