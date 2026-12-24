# Acompanhamento

Fonte canônica do estado, das próximas ações e das pendências. Atualizado em 24/12/2026. Confirme branches, PRs e CI no GitHub antes de agir.

## Estado das entregas

| Entrega | Estado | Evidência |
|---|---|---|
| Design inicial | 42/42 pranchas aprovadas visualmente; 10 importações no Figma confirmadas | [Inventário](design/inventario-de-telas.md) |
| C01-T01, fundação técnica | Concluída, homologada e integrada | [PR #1](https://github.com/bernardowillian/diversao-sem-fio-kids/pull/1), merge `ce88f96` |
| C02-T01, fundamentos visuais | Revisada, homologada e integrada | [PR #2](https://github.com/bernardowillian/diversao-sem-fio-kids/pull/2), SHA `98b0046`, merge `7fdc5d2` |
| ORG-01A, inventário e plano documental | Concluída e aprovada pelo mantenedor | Resultado aplicado na ORG-01B |
| ORG-01B, reorganização documental | Em execução até sua integração | PR da branch `docs/org-01b` |

Aprovação visual não equivale a aprovação comercial. O código atual tem a página temporária em `/` e a prévia `/design-system`, disponível só em desenvolvimento. Nenhum requisito funcional do MVP foi concluído.

Detalhes das verificações da C01-T01 e da C02-T01: [controle histórico](historico/controle-de-desenvolvimento.md).

### CI da integração da C02-T01

A CI do PR #2 passou antes do merge. A [execução na main](https://github.com/bernardowillian/diversao-sem-fio-kids/actions/runs/51676265805) falhou sem iniciar o job: o GitHub informou falha de pagamento ou limite de gastos da conta. Na mesma revisão (`7fdc5d2`), lint, tipos, build e os 4 testes em produção passaram localmente em 24/12/2026, com Node.js 24.22.3.

## Próximas ações

1. Revisar e, com autorização, integrar a ORG-01B.
2. ORG-01C: incorporar materiais, otimizar o portfólio, revisar visualmente e limpar os textos provisórios. Ver [materiais](../materiais/README.md).
3. Atualizar as fontes dos assistentes com o [protocolo de continuidade](PROTOCOLO_CONTINUIDADE.md).
4. Revisar o Design System conforme a [direção atual](design/direcao-atual.md).
5. Desenvolver os componentes públicos de forma incremental (navbar, footer e hero primeiro).

Cada tarefa depende de autorização.

## Pendências e riscos

| Item | Situação |
|---|---|
| CI no GitHub Actions | Bloqueada por cobrança ou limite de gastos. O mantenedor precisa verificar “Billing & plans” |
| `cross-spawn` | Vulnerabilidade alta relatada pelo `npm audit`. Achado preexistente relatado pelo executor; aplicabilidade, cadeia de dependências e correção a investigar |
| `minimatch` | Vulnerabilidade baixa relatada pelo `npm audit`. Mesma situação |
| Validações comerciais, incluindo o número de WhatsApp | Abertas: [perguntas à proprietária](produto/visao-e-escopo.md#24-questões-a-validar-com-a-proprietária) |
| Acessibilidade e desempenho | Auditoria WCAG ampla, navegador do Instagram em aparelho real e peso da home dependem das telas de produto |
| CI e hardening | Avaliar fixação das Actions por SHA e cache |
| Ilustrações e fotos de produtos | Origem e licença a confirmar na ORG-01C |
| Hospedagem comercial | Adiada para a etapa final (D24) |
