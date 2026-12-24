> **Documento histórico, não vigente.** Roadmap e estimativas originais (seções 21 e 22 do documento mestre). Não é cronograma obrigatório. [Índice do histórico](../HISTORY.md) · [Acompanhamento](../ACOMPANHAMENTO.md)

# Roadmap — abordagem vigente

Atualizado em 28/11/2026. Referência: [documento mestre](documento-mestre-v1.2.md) e [decisões](../DECISOES.md). O processo original foi simplificado pelo solicitante para usar Figma apenas como registro visual.

| Fase | Entrega | Status |
|---|---|---|
| Planejamento | Documento mestre e briefing | Elaborados; validações comerciais pendentes |
| Design inicial | 10 HTMLs e Figma | Aprovado e importado |
| Público complementar | HTMLs 11–21 | Aprovado; importação não confirmada |
| Estrutura documental | Repositório, fontes, 42 HTMLs, AGENTS | Estrutura inicial |
| Admin complementar | HTMLs 22–35 | Aprovado e versionado; importação não confirmada |
| Mobile prioritário | HTMLs 36–42 | Aprovado e versionado; importação não confirmada |
| Handoff | Inventário final, pendências e plano de prompts | Design inicial concluído |
| Fundação local | [C01-T01](prompts/ciclo-01-fundacao.md) | Concluída, homologada e integrada à main |
| Implementação de produto | Design system, frontend público, dados/auth, leads, agenda, gestão e integrações | Pendente. Cada tarefa exige autorização |
| QA e publicação | Testes, conteúdo aprovado, backups, segurança, treinamento e deploy | Pendente |

O design inicial está aprovado. Cada tarefa de implementação exige autorização explícita. Figma não exige Auto Layout, variáveis avançadas nem protótipo conectado. Validações de responsividade, acessibilidade, segurança e fluxos reais são critérios de código, não dispensadas.

Diretriz vigente (D22): WhatsApp é o canal principal de contato, orçamento e negociação. CTAs de orçamento levam diretamente à conversa com mensagem contextualizada e editável, sem exigir cadastro, formulário ou gravação de lead; não enviar mensagens automaticamente. Formulário registrado permanece alternativa opcional para quem preferir retorno da equipe, com WhatsApp destacado antes e depois. O painel organiza leads de formulário e permite registro manual de contatos recebidos pelo WhatsApp, notas/status e conversão manual em evento; não é chat, CRM complexo, checkout nem negociação dentro do site. Clique no WhatsApp não prova envio ou contratação. Não incluir PII de crianças, telefone do responsável ou observações privadas em URLs/analytics. O número da empresa precisa ser validado. Disponibilidade é indicativa; confirmação humana.

Hospedagem final do frontend será definida na etapa final, com testes antes da publicação; desenvolver localmente sem acoplamento desnecessário. Design pode ser revisado na implementação mediante registro.

## Roadmap original (referência histórica)

## 21. Roadmap de desenvolvimento

Estimativa em esforço, não promessa de calendário. Dependências entre etapas permitem sobreposição com aprovação. Cada etapa tem responsável sugerido: PO (produto/proprietária), UX (design), DEV (engenharia), QA (qualidade). Handoff usa o prompt separado. Todos os gates devem registrar decisões.

| Etapa | Objetivo/tarefas | Dependência | Entregável / critério de conclusão |
|---|---|---|---|
| 1 Descoberta (PO) | Entrevistas, validar oferta, agenda, preços, mídia, operação e público | Fontes | Ata + respostas bloqueantes aprovadas |
| 2 Planejamento (PO) | Priorizar RF/RNF, escopo e métricas | 1 | Documento mestre versionado e MVP aprovado |
| 3 Arquitetura de informação (UX) | Sitemap, inventário, conteúdo e fluxos | 1–2 | Navegação validada em tarefas |
| 4 UX/wireframes (UX) | Desktop/mobile, formulários, admin, estados | 3 | Fluxos de baixa fidelidade e teste formativo |
| 5 Direção artística (UX) | Moodboard A/B/C, logo original, seleção de ativos | 1, 3 | Conceito e licenças aprovados |
| 6 Design system (UX) | Tokens, componentes, variantes, contraste | 4–5 | Biblioteca Figma organizada e testada |
| 7 Alta fidelidade (UX) | Páginas públicas e admin, estados, conteúdo real aprovado | 6 | Frames desktop/mobile e tablet crítico, revisão proprietária |
| 8 Protótipo (UX/QA) | Conectar jornada, simular erros/conflitos, testar | 7 | Protótipo navegável + registro de feedback e ajustes |
| 9 Frontend (DEV) | Shell, componentes, páginas, responsividade e motion | 6–8 | Build, testes visuais e a11y; sem dependência de mock para produção |
| 10 Backend (DEV) | Endpoints, autenticação, leads, cache, validação | 2, 8, 11 | Contratos e testes de autorização/erros |
| 11 Banco (DEV) | Modelo revisado, migrações, seed aprovado, RLS, transações | 1–2 | Schema testado, concorrência e acesso anônimo negado |
| 12 Admin (DEV) | CRUD, agenda, permissões, publicação, mídia, leads | 9–11 | Fluxos ponta a ponta e teste com proprietária |
| 13 Integrações (DEV) | WhatsApp, e-mail aviso, analytics minimizado, storage/CDN | 10–12 | Links/canais reais testados, nenhum envio automático de WhatsApp |
| 14 Testes (QA) | Funcional, a11y, mobile, performance, segurança, restauração | 9–13 | Checklist de aceitação P0; sem falhas críticas |
| 15 Publicação (DEV/PO) | Domínio, HTTPS, SEO, backup, treinamento, go/no-go | 14 | Aprovação, smoke test, plano rollback e contas da empresa |
| 16 Manutenção (PO/DEV) | Agenda, leads, mídia, patches, métricas, orçamento | 15 | Rotina mensal, responsável definido, revisão 30–60 dias |

**Operação pós-lançamento:** proprietária atualiza agenda a cada confirmação/cancelamento, revisa leads diariamente quando trabalha, atualiza preços antes de mudanças, valida mídias antes da publicação. Desenvolvedor revisa dependências e segurança mensalmente, verifica alertas e custos, testa restauração periodicamente (sugestão trimestral), revisa métricas e bugs. Definir SLA interno de atendimento, incidentes e retirada de conteúdo com proprietária, sem prometer prazo não acordado no site.

## Estimativas originais

## 22. Estimativas de complexidade, esforço e custos

### 22.1 Esforço de desenvolvimento (intervalos estimados, não orçamento comercial)

Premissas: pequeno negócio, 15 itens iniciais, uma proprietária, 1–2 desenvolvedores generalistas, designer, conteúdo pronto e aprovado, sem pagamentos, sem vídeos longos, agenda com recursos básicos. Estimativa em pessoa-hora; revisão após descoberta, protótipo e regra real de simultaneidade. Não inclui fotografia, ilustração sob encomenda, jurídico ou copy extensa além do conteúdo básico.

| Frente | Complexidade | Horas estimadas |
|---|---|---:|
| Descoberta, requisitos e IA | Média | 24–40 |
| UX, direção, design system, alta fidelidade e protótipo | Alta | 70–120 |
| Frontend público, responsivo, catálogo, galeria, comparação, motion | Alta | 70–120 |
| Banco, auth, backend, RLS e leads | Alta | 55–90 |
| Agenda pública/privada e conflitos transacionais | Alta | 45–80 |
| Admin catálogo/conteúdo/mídia/leads/configurações | Alta | 65–110 |
| Integrações, SEO, performance e observabilidade | Média | 20–40 |
| QA, acessibilidade, segurança, publicação e treinamento | Alta | 40–70 |
| **Subtotal** | | **389–670** |
| Reserva de incerteza ~15% | | **58–101** |
| **Total indicativo** | | **447–771** |

Com 25–30h produtivas/semana de uma pessoa, ordem de grandeza de 15–31 semanas-pessoa; não é duração de calendário, equipe paralela e aprovações alteram o prazo. Não confundir esforço com tempo de execução. Exemplo de investimento em mão de obra, usando taxa hipotética negociável de R$ 80–150/h: aproximadamente R$ 35,8 mil–115,7 mil; não cotação de mercado. Vitrine simplificada sem agenda/CRM personalizados reduziria escopo significativamente, mas não entrega todo MVP. Se orçamento menor, fatiar como seção 20. V2 requer nova estimativa (recomendador simples ~12–24h; vídeos/consentimento ~16–40h; integração calendário ~24–60h, sujeitos a desenho e testes).

### 22.2 Infraestrutura recorrente

**Diretriz vigente (28/11/2026):** custo recorrente mínimo, domínio próprio pago por um ano pelo solicitante e serviços gratuitos quando adequados ao uso comercial e aos requisitos de qualidade. Supabase mantém-se como escolha de banco/Auth/Storage; Edge Functions e PostgreSQL podem concentrar lógica de backend sem servidor dedicado. Hospedagem final pendente de avaliação: Cloudflare Workers/Static Assets primeiro, Netlify Free como alternativa e Vercel Pro se necessário. Vercel Hobby é restrita a uso pessoal não comercial. Supabase Free é adequado para desenvolvimento e candidato para produção inicial apenas após avaliação de pausa, quotas, backups externos, restauração e risco operacional.

| Cenário | Base mensal USD, sem extras |
|---|---:|
| Desenvolvimento local/Free | US$ 0 |
| Hospedagem comercial gratuita compatível + Supabase Free, condicionada aos gates | US$ 0 |
| Hospedagem gratuita + Supabase Pro | US$ 25 |
| Vercel Pro + Supabase Free, condicionada aos gates | US$ 20 |
| Vercel Pro + Supabase Pro | US$ 45 |

Domínio, impostos, câmbio, e-mail, backups, consumo e assentos não incluídos. Não há compromisso de custo zero em produção. Validar cotas, termos, titularidade, compatibilidade, recuperação e segurança antes de lançar. Ver [infraestrutura e custos](../arquitetura/infraestrutura-e-custos.md) para limites, fontes oficiais e gatilhos de upgrade. Nenhum serviço contratado.


## Ciclo 02 — Design System em código

A C02-T01 foi implementada em branch e aguarda revisão técnica e homologação. [Fundamentos visuais](prompts/c02-t01-design-foundations.md).

A C02-T02 prevê componentes reutilizáveis, formulários e estados. A C02-T03 prevê as estruturas pública e administrativa. Ambas dependem da homologação da tarefa anterior.
