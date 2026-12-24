# Acompanhamento

Fonte canônica do estado, das próximas ações e das pendências. Atualizado em 24/12/2026. Confirme branches, PRs e CI no GitHub antes de agir.

## Estado das entregas

| Entrega | Estado | Evidência |
|---|---|---|
| Design inicial | 42/42 pranchas aprovadas visualmente; 10 importações no Figma confirmadas | [Inventário](design/inventario-de-telas.md) |
| C01-T01, fundação técnica | Concluída, homologada e integrada | [PR #1](https://github.com/bernardowillian/diversao-sem-fio-kids/pull/1), merge `ce88f96` |
| C02-T01, fundamentos visuais | Revisada, homologada e integrada | [PR #2](https://github.com/bernardowillian/diversao-sem-fio-kids/pull/2), SHA `98b0046`, merge `7fdc5d2` |
| ORG-01A, inventário e plano documental | Concluída e aprovada pelo mantenedor | Resultado aplicado na ORG-01B |
| ORG-01B, reorganização documental | Parecer favorável do orientador, condicionado a ajustes documentais já aplicados; aguarda revisão final e autorização de merge | [PR #3](https://github.com/bernardowillian/diversao-sem-fio-kids/pull/3) |

Aprovação visual não equivale a aprovação comercial. O código atual tem a página temporária em `/` e a prévia `/design-system`, disponível só em desenvolvimento. Nenhum requisito funcional do MVP foi concluído.

Detalhes das verificações da C01-T01 e da C02-T01: [controle histórico](historico/controle-de-desenvolvimento.md).

### CI

Consultada em 24/12/2026, com conclusão `success` nas duas execuções:

- [PR #3](https://github.com/bernardowillian/diversao-sem-fio-kids/actions/runs/51677302395), SHA `771ed4f`. Commits posteriores têm execução própria, visível na PR.
- [`main` após a integração da PR #2](https://github.com/bernardowillian/diversao-sem-fio-kids/actions/runs/51676265805), SHA `7fdc5d2`.

Histórico: antes, a execução na `main` havia falhado sem iniciar o job, com aviso do GitHub de falha de pagamento ou limite de gastos. A causa da resolução não foi verificada.

## Próximas ações

1. Revisão final da PR #3 e, com autorização explícita, integração da ORG-01B.
2. ORG-01C: confirmar a cobertura para divulgação pública (D37), incorporar materiais, otimizar o portfólio, revisar visualmente e limpar os textos provisórios. Ver [materiais](../materiais/README.md).
3. Atualizar as fontes dos assistentes com o [protocolo de continuidade](PROTOCOLO_CONTINUIDADE.md).
4. Investigar `cross-spawn` e `minimatch` antes de expandir o frontend.
5. Revisar o Design System conforme a [direção atual](design/direcao-atual.md).
6. Desenvolver os componentes públicos de forma incremental (navbar, footer e hero primeiro).

Cada tarefa depende de autorização.

## Pendências e riscos

| Item | Situação |
|---|---|
| `cross-spawn` | Vulnerabilidade alta relatada pelo `npm audit`. Achado preexistente relatado pelo executor; investigar aplicabilidade, cadeia de dependências e correção antes da expansão funcional do frontend |
| `minimatch` | Vulnerabilidade baixa relatada pelo `npm audit`. Mesma situação |
| Validações comerciais, incluindo o número de WhatsApp | Abertas: [perguntas à proprietária](produto/visao-e-escopo.md#24-questões-a-validar-com-a-proprietária) |
| Acessibilidade e desempenho | Auditoria WCAG ampla, navegador do Instagram em aparelho real e peso da home dependem das telas de produto |
| CI e hardening | Avaliar fixação das Actions por SHA e cache |
| Ilustrações e fotos de produtos | Origem e licença a confirmar na ORG-01C |
| Materiais no repositório público | Confirmar na ORG-01C a cobertura para divulgação pública (D37) |
| Hospedagem comercial | Adiada para a etapa final (D24) |
