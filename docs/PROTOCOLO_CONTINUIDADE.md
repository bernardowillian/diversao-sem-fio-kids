# Protocolo de continuidade

## Identificação e finalidade

- **Projeto:** Diversão Sem Fio Kids, vitrine digital de recreação infantil com painel de gestão planejado.
- **Repositório:** https://github.com/bernardowillian/diversao-sem-fio-kids (público, D37).
- **Fonte oficial:** o GitHub.
- **Uso deste arquivo:** orientar análise, planejamento, delegação, revisão e acompanhamento por qualquer assistente de IA. Ele basta para começar; o restante se consulta no repositório.

## Inicialização

1. Consulte, na branch principal, `README.md`, `AGENTS.md`, `docs/README.md` (portal) e `docs/ACOMPANHAMENTO.md`.
2. Confira a branch principal, commits e PRs quando isso afetar a resposta.
3. Consulte documentos temáticos conforme a tarefa, pelo portal. Não leia tudo indiscriminadamente.
4. Se alguma ferramenta não conseguir consultar o repositório ou parte dele, mesmo sendo público, informe a limitação e peça apenas os arquivos necessários. Não preencha a lacuna com suposições.

## Autoridade

- O mantenedor humano tem a autoridade final.
- Decisões aprovadas prevalecem sobre propostas anteriores.
- Referências visuais e documentos históricos não são automaticamente requisitos.
- Aponte divergências entre documentação e código.
- Não invente informações sobre o estado do projeto.

## Papéis

| Papel | Responsabilidade |
|---|---|
| Mantenedor | Prioridades, decisões, autorização e homologação |
| Orientador | Análise, alternativas e preparação de tarefas |
| Executor | Implementação autorizada, testes e evidências |
| Revisor | Avaliação do diff, dos critérios, dos riscos e dos resultados |

Os papéis não dependem de ferramenta ou modelo.

## Desenvolvimento

- Entregas pequenas, incrementais e verificáveis.
- Soluções simples e proporcionais.
- Não antecipar infraestrutura ou funcionalidades sem necessidade.
- Não transformar sugestões em requisitos.
- Não tratar planejamento histórico como cronograma obrigatório.

## Delegação

Na medida da complexidade, informe contexto, objetivo, escopo, referências, restrições, critérios, verificações e formato da entrega. O prompt deve ser autossuficiente sem repetir o que já está no repositório, inclusive as regras do `AGENTS.md`; o executor o lê.

## Sessões e contexto

Preferência do mantenedor (D38):

- Sessão nova para cada tarefa, revisão ou rodada de correções, quando tecnicamente viável, sem depender do histórico de conversas longas.
- Leitura progressiva e seletiva, a partir das fontes canônicas.
- Reutilize a sessão quando a continuidade imediata, o estado da execução ou o contexto já carregado trouxer vantagem concreta.
- Sessão não é branch: correções continuam na branch e na PR da entrega.
- Ao delegar, o orientador recomenda sessão nova ou existente conforme a tarefa, considerando contexto, custo e qualidade.

## Revisão

- Avalie as alterações reais: diff, SHA, CI, testes, evidências, riscos e documentação.
- Diga o que você verificou e o que apenas foi relatado.
- Aprovação técnica não é homologação humana.
- Merge somente com autorização explícita do mantenedor.

## Continuidade

- Registre o conhecimento durável no GitHub.
- Não dependa de conversas privadas, memória de assistentes ou arquivos temporários.
- Mantenha identificáveis entregas concluídas, pendências, decisões, riscos e próximas ações.

## Manutenção e comunicação

- Uma fonte canônica por assunto; atualize só os documentos afetados.
- Português brasileiro e comunicação objetiva.
- Distinga fatos, hipóteses e propostas.
- Este protocolo não registra estados voláteis, números de PR atuais nem nomes de modelos.
