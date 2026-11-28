# Roadmap — abordagem vigente

Atualizado em 28/11/2026. Referência: [documento mestre](../planejamento/documento-mestre.md) e [decisões](../decisoes/registro-de-decisoes.md). O processo original foi simplificado pelo solicitante para usar Figma apenas como registro visual.

| Fase | Entrega | Status |
|---|---|---|
| Planejamento | Documento mestre e briefing | Elaborados; validações comerciais pendentes |
| Design inicial | 10 HTMLs e Figma | Aprovado e importado |
| Público complementar | HTMLs 11–21 | Aprovado; importação não confirmada |
| Estrutura documental | Repositório, fontes, 21 HTMLs, AGENTS | Estrutura inicial |
| Admin complementar | HTMLs 22–35 | Pendente; próxima tarefa |
| Mobile prioritário | HTMLs 36–42 | Pendente |
| Handoff | Revisão, inventário final, pendências e plano de prompts | Pendente |
| Implementação autorizada | Fundação, frontend público, dados/auth, leads, agenda, gestão, integrações | Pendente |
| QA e publicação | Testes, conteúdo aprovado, backups, segurança, treinamento e deploy | Pendente |

Não iniciar implementação antes de fechar as referências e receber autorização. Figma não exige Auto Layout, variáveis avançadas nem protótipo conectado. Validações de responsividade, acessibilidade, segurança e fluxos reais são critérios de código, não dispensadas.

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

Valores oficiais consultados em 27/11/2026: Vercel Pro anunciado a US$20/mês; Supabase Pro a partir de US$25/mês. Vercel Hobby não deve ser assumido como hospedagem comercial adequada; verificar termos. Supabase Free tem pausa por inatividade e limites; usar em protótipo/dev, não contar com ele para operação crítica. Supabase Pro informa backup diário do banco por 7 dias; arquivos precisam de estratégia separada. Planos, impostos, câmbio, consumo e assentos podem variar.

| Componente | Cenário recomendado | Premissa mensal/anual |
|---|---|---|
| Vercel Pro | 1 projeto comercial, base | US$20/mês, revisar assentos/uso excedente |
| Supabase Pro | 1 projeto produção, base | US$25/mês, adicionais por compute/ambiente/uso |
| Domínio | Registro em nome da empresa | R$ 40–100/ano como provisão, cotar registrador/TLD |
| E-mail transacional, monitoramento, analytics | Básico com quotas ou plano econômico | R$ 0–100/mês estimados, sem compromisso com fornecedor |
| Backup de arquivos/armazenamento extra | Pequeno acervo otimizado | R$ 0–80/mês estimados, testar volume e egress |
| Manutenção | 4–8h/mês inicialmente | Negociar; com taxa hipotética acima, R$ 320–1.200/mês, sem novos recursos |

**Base de plataformas:** US$45/mês, excluindo extras. Para planejamento e não como cotação cambial, câmbio hipotético R$ 6/US$ → R$270/mês; somando domínio rateado, monitoramento/e-mail e backup, provisão aproximadamente R$275–460/mês antes de impostos e manutenção. Reservar R$300–550/mês como envelope operacional inicial [H], revisar com uso real. Vídeos podem elevar banda/armazenamento; segundo ambiente pago, mais assentos, imagens transformadas e incidentes alteram custos. Alternativa mais econômica: site estático comercial em hospedagem de baixo custo + CMS simples e WhatsApp, mas exigiria adiar agenda transacional e gestão integrada. Não escolher fornecedor antes de aprovar custo, titularidade, região e contratos de dados.
