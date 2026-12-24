# Acompanhamento

Fonte canônica do estado, das próximas ações e das pendências. Atualizado em 24/12/2026. Confirme branches, PRs e CI no GitHub antes de agir.

## Estado das entregas

| Entrega | Estado | Evidência |
|---|---|---|
| Design inicial | 42/42 pranchas aprovadas visualmente; 10 importações no Figma confirmadas | [Inventário](design/inventario-de-telas.md) |
| C01-T01, fundação técnica | Concluída, homologada e integrada | [PR #1](https://github.com/bernardowillian/diversao-sem-fio-kids/pull/1), merge `ce88f96` |
| C02-T01, fundamentos visuais | Revisada, homologada e integrada | [PR #2](https://github.com/bernardowillian/diversao-sem-fio-kids/pull/2), SHA `98b0046`, merge `7fdc5d2` |
| ORG-01A, inventário e plano documental | Concluída e aprovada pelo mantenedor | Resultado aplicado na ORG-01B |
| ORG-01B, reorganização documental | Revisada, autorizada e integrada; CI posterior ao merge aprovada | [PR #3](https://github.com/bernardowillian/diversao-sem-fio-kids/pull/3), merge `7f388b53bbaaf31364c800edcf5e0bdfc7a293fb`, [CI](https://github.com/bernardowillian/diversao-sem-fio-kids/actions/runs/51680010797) |
| ORG-01C, materiais e referências | Executada; aguarda revisão e autorização de merge. CI e revisão visíveis na PR | Branch `docs/org-01c`, [inventário](../materiais/README.md) |

Aprovação visual não equivale a aprovação comercial. O código atual tem a página temporária em `/` e a prévia `/design-system`, disponível só em desenvolvimento. Nenhum requisito funcional do MVP foi concluído.

Detalhes das verificações da C01-T01 e da C02-T01: [controle histórico](historico/controle-de-desenvolvimento.md).

### CI

Consultada em 24/12/2026, com conclusão `success`:

- [`main` após a integração da PR #3](https://github.com/bernardowillian/diversao-sem-fio-kids/actions/runs/51680010797), SHA `7f388b5`.
- [`main` após a integração da PR #2](https://github.com/bernardowillian/diversao-sem-fio-kids/actions/runs/51676265805), SHA `7fdc5d2`.

Histórico: antes, a execução na `main` havia falhado sem iniciar o job, com aviso do GitHub de falha de pagamento ou limite de gastos. A causa da resolução não foi verificada.

## Próximas ações

1. Revisão da PR da ORG-01C e, com autorização explícita, integração.
2. Atualizar as fontes dos assistentes com o [protocolo de continuidade](PROTOCOLO_CONTINUIDADE.md).
3. Investigar `cross-spawn` e `minimatch` antes de expandir o frontend.
4. Revisar o Design System conforme a [direção atual](design/direcao-atual.md).
5. Desenvolver os componentes públicos de forma incremental (navbar, footer e hero primeiro).

Cada tarefa depende de autorização.

## Pendências e riscos

| Item | Situação |
|---|---|
| `cross-spawn` | Vulnerabilidade alta relatada pelo `npm audit`. Achado preexistente relatado pelo executor; investigar aplicabilidade, cadeia de dependências e correção antes da expansão funcional do frontend |
| `minimatch` | Vulnerabilidade baixa relatada pelo `npm audit`. Mesma situação |
| Validações comerciais, incluindo o número de WhatsApp | Abertas: [perguntas à proprietária](produto/visao-e-escopo.md#24-questões-a-validar-com-a-proprietária) |
| Acessibilidade e desempenho | Auditoria WCAG ampla, navegador do Instagram em aparelho real e peso da home dependem das telas de produto |
| CI e hardening | Avaliar fixação das Actions por SHA e cache |
| Licenças de ilustrações, fotos de produtos e elementos do Canva | Autoria e termos não informados; confirmar antes de usar no site ([inventário](../materiais/README.md)) |
| Hospedagem comercial | Adiada para a etapa final (D24) |
