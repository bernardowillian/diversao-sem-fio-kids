# Engenharia de prompts — Codex

Status: planejamento; prompts de implementação não autorizados nem executados. A versão final será preparada após completar os lotes de design. O [AGENTS.md](../../AGENTS.md) contém regras permanentes. O [briefing de design original](../design/prompt-design-original.md) é referência histórica, não prompt de código.

## Padrão de prompt por tarefa
- Objetivo, escopo e o que não implementar.
- Referências de requisitos (RF/RNF/RB), rotas e HTMLs aprovados; critérios AC.
- Inspecionar repositório antes de alterar; preservar código e documentação existentes.
- Layout fluido mobile-first e testes 320/390/768/1024/1440+; sem copiar posições absolutas. Componentes reutilizáveis, tokens semânticos, acessibilidade e motion reduzido.
- Regras de negócio, privacidade, segurança e integrações específicas.
- Estados, erros e validação; testes automatizados e manuais pertinentes.
- Saída: resumo, arquivos modificados, testes de fato executados, pendências; atualizar controle, decisões e todos os documentos afetados, substituindo referências desatualizadas e verificando consistência.

## Ordem proposta para futuras tarefas (não executar agora)
1. Fundação e arquitetura do repositório; confirmar versões e ambientes, avaliar hospedagem comercial gratuita e limites do Supabase conforme [infraestrutura e custos](../arquitetura/infraestrutura-e-custos.md). Não provisionar recursos pagos sem autorização.
2. Design system em código e shell público/admin.
3. Site público e catálogo/galeria/agenda/orçamento (inicialmente dados de teste explícitos).
4. Banco, auth/MFA, RLS, dados e serviços privados.
5. Gestão administrativa e integrações ponta a ponta.
6. QA, hardening, validação comercial, deploy e operação.

Dividir em tarefas menores e revisar dependências após design final. Não usar prompts para implantar serviços sem autorização.
