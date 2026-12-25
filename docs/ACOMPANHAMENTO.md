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
| ORG-01C, materiais e referências | Integrada com homologação parcial | [PR #4](https://github.com/bernardowillian/diversao-sem-fio-kids/pull/4), merge `89af9a4f7013c8a9fd7bb6e4b1307a407824fde0`, [inventário](../materiais/README.md) |
| Migração das fontes do ChatGPT | Concluída conforme confirmação do mantenedor em 24/12/2026 | [Protocolo de continuidade](PROTOCOLO_CONTINUIDADE.md) para inicialização e GitHub como fonte oficial |
| SEC-01 | Investigação concluída, homologada e integrada | [PR #5](https://github.com/bernardowillian/diversao-sem-fio-kids/pull/5), SHA homologado `7f80e3dbfe150938b3cb3cb17ff03167e65984bb`, merge `b264074eeb17b534c044c97d4b07060fabb527e8` |
| SEC-02A | Correção das duas transitivas em `security/sec-02a`, aguardando revisão técnica e homologação | [Procedimento e resultados](arquitetura/seguranca.md#sec-02a) |

A homologação da ORG-01C foi parcial. A PR registra conferência das 25 páginas e dos 15 preços e testes dos protótipos em cópias sem `sandbox`. Essas verificações técnicas não comprovam homologação humana integral. O PDF otimizado perdeu as tags de acessibilidade e os protótipos não passaram por auditoria de acessibilidade. A divulgação das fotos no repositório é pública e cópias podem persistir após remoção (D37 e D39).

Aprovação visual não equivale a aprovação comercial. O código atual tem a página temporária em `/` e a prévia `/design-system`, disponível só em desenvolvimento. Nenhum requisito funcional do MVP foi concluído.

Detalhes das verificações da C01-T01 e da C02-T01: [controle histórico](historico/controle-de-desenvolvimento.md).

### CI

Consultada em 24/12/2026, com conclusão `success`:

- [`main` após a integração da PR #5](https://github.com/bernardowillian/diversao-sem-fio-kids/actions/runs/51688254976), SHA `b264074`.
- [PR #4](https://github.com/bernardowillian/diversao-sem-fio-kids/actions/runs/51682493678), SHA `dedcd9e`, e [`main` após o merge](https://github.com/bernardowillian/diversao-sem-fio-kids/actions/runs/51683887258), SHA `89af9a4`.
- [`main` após a integração da PR #3](https://github.com/bernardowillian/diversao-sem-fio-kids/actions/runs/51680010797), SHA `7f388b5`.
- [`main` após a integração da PR #2](https://github.com/bernardowillian/diversao-sem-fio-kids/actions/runs/51676265805), SHA `7fdc5d2`.

Histórico: antes, a execução na `main` havia falhado sem iniciar o job, com aviso do GitHub de falha de pagamento ou limite de gastos. A causa da resolução não foi verificada.

## Próximas ações

1. Revisar a SEC-02A e avaliar a limitação de testes em Windows antes da homologação e da autorização de merge.
2. Na SEC-02B, avaliar a cópia de `cross-spawn` incorporada ao Next.js antes de expandir o frontend.
3. Revisar o Design System conforme a [direção atual](design/direcao-atual.md).
4. Desenvolver os componentes públicos de forma incremental (navbar, footer e hero primeiro).

Cada tarefa depende de autorização.

## Pendências e riscos

| Item | Situação |
|---|---|
| Dependências | Os dois alertas da SEC-01 ficaram ausentes na auditoria da [SEC-02A](arquitetura/seguranca.md#sec-02a). A cópia incorporada ao Next.js permanece inalterada e pendente de avaliação |
| Validações comerciais, incluindo o número de WhatsApp | Abertas: [perguntas à proprietária](produto/visao-e-escopo.md#24-questões-a-validar-com-a-proprietária) |
| Acessibilidade e desempenho | Auditoria WCAG ampla, navegador do Instagram em aparelho real e peso da home dependem das telas de produto |
| CI e hardening | Avaliar fixação das Actions por SHA e cache |
| Licenças de ilustrações, fotos de produtos e elementos do Canva | Autoria e termos não informados; confirmar antes de usar no site ([inventário](../materiais/README.md)) |
| Hospedagem comercial | Adiada para a etapa final (D24) |
