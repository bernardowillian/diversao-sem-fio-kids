# Engenharia de prompts — Codex

Status: planejamento; prompts de implementação não autorizados nem executados. Os quatro lotes de design foram aprovados e versionados (42/42). O primeiro prompt executável está preparado; ver [handoff](../design/handoff-desenvolvimento.md). O [AGENTS.md](../../AGENTS.md) contém regras permanentes. O [briefing de design original](../design/prompt-design-original.md) é referência histórica, não prompt de código.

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

## Ordem proposta para futuras tarefas (não executar agora)
1. Fundação e arquitetura do repositório; confirmar versões e ambientes locais, limites do Supabase e portabilidade; avaliar hospedagem comercial na etapa final conforme [infraestrutura e custos](../arquitetura/infraestrutura-e-custos.md). Não provisionar recursos pagos sem autorização.
2. Design system em código e shell público/admin.
3. Site público e catálogo/galeria/agenda/orçamento (inicialmente dados de teste explícitos).
4. Banco, auth/MFA, RLS, dados e serviços privados.
5. Gestão administrativa e integrações ponta a ponta.
6. QA, hardening, validação comercial, deploy e operação.

Dividir em tarefas menores e revisar dependências após design final. Não usar prompts para implantar serviços sem autorização.

## Registro de prompts por tarefa

| ID | Tarefa | Estado |
|---|---|---|
| C01-T01 | [Fundação técnica e configuração local](ciclo-01-fundacao.md) | Preparado; execução e aceite pendentes |

A sequência detalhada dos próximos ciclos seguirá o handoff, sendo refinada após a revisão da fundação. Não executar tarefas posteriores automaticamente.
