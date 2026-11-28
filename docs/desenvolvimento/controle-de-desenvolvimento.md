# Controle de desenvolvimento

Atualizado: 28/11/2026. Design inicial aprovado e versionado; **não há site implementado**.

| Entrega | Estado | Evidência |
|---|---|---|
| Documento mestre e briefing | Elaborados | docs/planejamento/documento-mestre.md e docs/design/prompt-design-original.md |
| Direção visual | Aprovada pelo solicitante | Pranchas 01–42 |
| Lote 01 | 10/10 aprovadas, importadas no Figma | Confirmação do solicitante na conversa |
| Lote 02 | 11/11 aprovadas, importação não confirmada | Confirmação do solicitante |
| Lote 03 | 14/14 aprovadas, importação não confirmada | HTMLs 22–35 versionados; aprovação na conversa |
| Lote 04 | 7/7 aprovadas, importação não confirmada | HTMLs 36–42 versionados; aprovação na conversa |
| Estrutura inicial | Criada nesta etapa | Repositório e arquivos versionados |
| Frontend, backend, banco, integrações, testes, deploy | Não iniciados | Nenhuma aplicação criada |

Design: 42/42 produzidas, aprovadas e versionadas (100%). Figma: 10/42 confirmadas. Aceitação comercial pela proprietária ainda pendente, conforme [documento mestre](../planejamento/documento-mestre.md) seção 24. Não confundir aprovação visual com liberação comercial ou testes funcionais.

## Atualização de infraestrutura e documentação — 28/11/2026

Repositório privado confirmado. Diretriz de custo mínimo registrada; Supabase como banco e backend gerenciado quando adequado. Domínio de um ano será presente do solicitante. Hospedagem comercial pendente de teste; Vercel Hobby não é adequada ao uso comercial. Documentação afetada deve ser reconciliada em cada entrega; ver [infraestrutura e custos](../arquitetura/infraestrutura-e-custos.md) e decisões D18–D21. Nenhuma infraestrutura provisionada, nenhum teste funcional executado.

## Lote 03 e ajuste de produto

14 HTMLs originais aprovados e versionados; renderização e overflow conferidos na entrega visual anterior, importação não verificada. Diretriz vigente (D22): WhatsApp é o canal principal de contato, orçamento e negociação. CTAs de orçamento levam diretamente à conversa com mensagem contextualizada e editável, sem exigir cadastro, formulário ou gravação de lead; não enviar mensagens automaticamente. Formulário registrado permanece alternativa opcional para quem preferir retorno da equipe, com WhatsApp destacado antes e depois. O painel organiza leads de formulário e permite registro manual de contatos recebidos pelo WhatsApp, notas/status e conversão manual em evento; não é chat, CRM complexo, checkout nem negociação dentro do site. Clique no WhatsApp não prova envio ou contratação. Não incluir PII de crianças, telefone do responsável ou observações privadas em URLs/analytics. O número da empresa precisa ser validado. Disponibilidade é indicativa; confirmação humana. Hospedagem final do frontend adiada para etapa final; design é evolutivo. Nenhuma aplicação implementada.

## Lote 04 e fechamento do design inicial — 28/11/2026

Sete referências mobile aprovadas pelo solicitante; preservadas no GitHub. Renderização e verificação de overflow em 390/320 px registradas na entrega visual anterior; nenhuma importação Figma adicional confirmada, nenhum teste funcional executado. Referências são evolutivas e não equivalem a aprovação comercial ou aplicação funcional.

## Próxima tarefa
C01-T01 — [Fundação técnica e configuração local](../prompts/ciclo-01-fundacao.md): prompt encaminhado ao Codex em 28/11/2026, com GPT-6.2 Sol Médio recomendado. Execução ainda não verificada; PR, revisão técnica, homologação e merge pendentes. Nenhum código ou infraestrutura foi confirmado na main. Revisar evidências antes de avançar para design system em código; consultar [handoff](../design/handoff-desenvolvimento.md).

## Modelo para registrar cada entrega
- Data / escopo / RF-RNF-RB-AC relacionados:
- Arquivos / commit ou PR:
- Resultado e evidências:
- Testes realmente executados:
- Pendências, riscos, próxima ação:

Fluxo D27: Codex cria PR, ChatGPT revisa, solicitante homologa e autoriza merge, ChatGPT verifica e integra. Nenhuma etapa deve ser registrada como homologada antes da confirmação real.
