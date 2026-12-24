> **Documento histórico, não vigente.** Registro de prompts superado pela D34. [Índice do histórico](../../HISTORY.md) · [Acompanhamento](../../ACOMPANHAMENTO.md)

# Engenharia de prompts — Codex

Os quatro lotes de design foram aprovados e versionados (42/42). A fundação C01-T01 foi homologada e integrada à main. Consulte o [handoff](../handoff-desenvolvimento.md) e o [AGENTS.md](../../../AGENTS.md). O [briefing de design original](../prompt-design-original.md) é referência histórica.

## Padrão de prompt por tarefa
- Objetivo, escopo e o que não implementar.
- Referências de requisitos (RF/RNF/RB), rotas e HTMLs aprovados; critérios AC.
- Inspecionar repositório antes de alterar; preservar código e documentação existentes.
- Layout fluido mobile-first e testes 320/390/768/1024/1440+; sem copiar posições absolutas. Componentes reutilizáveis, tokens semânticos, acessibilidade e motion reduzido.
- Regras de negócio, privacidade, segurança e integrações específicas.
- Estados, erros e validação; testes automatizados e manuais pertinentes.
- Saída: resumo, arquivos modificados, testes de fato executados, pendências; atualizar controle, decisões e todos os documentos afetados, substituindo referências desatualizadas e verificando consistência.

Diretriz vigente (D22): WhatsApp é o canal principal de contato, orçamento e negociação. CTAs de orçamento levam diretamente à conversa com mensagem contextualizada e editável, sem exigir cadastro, formulário ou gravação de lead; não enviar mensagens automaticamente. Formulário registrado permanece alternativa opcional para quem preferir retorno da equipe, com WhatsApp destacado antes e depois. O painel organiza leads de formulário e permite registro manual de contatos recebidos pelo WhatsApp, notas/status e conversão manual em evento; não é chat, CRM complexo, checkout nem negociação dentro do site. Clique no WhatsApp não prova envio ou contratação. Não incluir PII de crianças, telefone do responsável ou observações privadas em URLs/analytics. O número da empresa precisa ser validado. Disponibilidade é indicativa; confirmação humana.

Ajustes de design durante implementação são esperados; documentar decisões e validar mudanças de negócio. Hospedagem do frontend decidida na etapa final, não na fundação.

## Fluxo obrigatório de Pull Requests (D27)

- Codex implementa exclusivamente a tarefa autorizada em branch própria, a partir da main atualizada, preservando alterações locais existentes. Usar uma branch por tarefa (ex.: feat/c01-t01-fundacao); se já existir trabalho da tarefa, reutilizar a branch e o PR, sem duplicar ou descartar mudanças.
- Nunca fazer push direto de implementação para main, merge, auto-merge, force push, deploy ou contratação. Codex deve commitar, publicar a branch e abrir PR com base main, usando a autenticação disponível; se bloqueado, reportar erro e passos para concluir manualmente, sem pedir segredos na conversa.
- PR deve conter ID da tarefa, escopo, arquivos/decisões, resultados reais de testes, critérios atendidos ou pendentes, riscos, passos de homologação local e link. Atualizar documentação afetada no mesmo PR. Não declarar homologação ou merge antes dos fatos.
- Solicitante encaminha relatório e link do PR ao ChatGPT. ChatGPT revisa diff real, checagens, escopo, segurança, documentação e pendências. Correções retornam ao Codex no mesmo PR. Solicitante testa e homologa. Somente após autorização explícita do solicitante, ChatGPT pode verificar novamente estado, SHA revisado, checagens e conflitos e executar merge se apto; não contornar proteção ou ignorar bloqueios. Se o PR mudou após revisão/homologação, reavaliar alterações antes do merge.
- Próxima tarefa só após merge verificado e controle atualizado. Modelo e esforço recomendados informados por tarefa: Sol Médio por padrão, Luna/Baixo para tarefas simples quando disponível; aumentar esforço ou usar Astra apenas quando complexidade justificar. Sem economizar à custa de testes e segurança.

## Ordem proposta
1. Fundação local C01-T01 implementada. Versões na [arquitetura técnica](../../arquitetura/tecnica.md). Limites dos serviços e hospedagem comercial serão reavaliados nas etapas correspondentes.
2. Design system em código e shell público/admin.
3. Site público e catálogo/galeria/agenda/orçamento (inicialmente dados de teste explícitos).
4. Banco, auth/MFA, RLS, dados e serviços privados.
5. Gestão administrativa e integrações ponta a ponta.
6. QA, hardening, validação comercial, deploy e operação.

Dividir em tarefas menores e revisar dependências após design final. Não usar prompts para implantar serviços sem autorização.

## Registro de prompts por tarefa

| ID | Tarefa | Estado |
|---|---|---|
| C01-T01 | [Fundação técnica e configuração local](ciclo-01-fundacao.md) | Concluída; homologada e integrada |
| C02-T01 | [Fundamentos visuais do Design System](c02-t01-design-foundations.md) | Implementada em branch, com revisão e homologação pendentes |

## Divisão do C02 (proposta)

- C02-T01: tokens, tipografia, estilos fundamentais e prévia local.
- C02-T02: componentes reutilizáveis, formulários e estados.
- C02-T03: estruturas de navegação pública e administrativa.

A sequência detalhada dos próximos ciclos seguirá o handoff, sendo refinada a partir da fundação concluída. Não executar tarefas posteriores automaticamente.
