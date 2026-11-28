# Requisitos funcionais e não funcionais

> Diretriz vigente (D22): WhatsApp é o canal principal de contato, orçamento e negociação. CTAs de orçamento levam diretamente à conversa com mensagem contextualizada e editável, sem exigir cadastro, formulário ou gravação de lead; não enviar mensagens automaticamente. Formulário registrado permanece alternativa opcional para quem preferir retorno da equipe, com WhatsApp destacado antes e depois. O painel organiza leads de formulário e permite registro manual de contatos recebidos pelo WhatsApp, notas/status e conversão manual em evento; não é chat, CRM complexo, checkout nem negociação dentro do site. Clique no WhatsApp não prova envio ou contratação. Não incluir PII de crianças, telefone do responsável ou observações privadas em URLs/analytics. O número da empresa precisa ser validado. Disponibilidade é indicativa; confirmação humana.


> Extratos do [documento mestre vigente](../planejamento/documento-mestre.md), preservados para consulta temática. O documento mestre e as decisões posteriores são as referências normativas; hipóteses e pendências não são regras comerciais aprovadas. 

## 6. Requisitos funcionais

P0 = indispensável para MVP; P1 = V2; P2 = futuro/opcional. A aceitação detalhada está na seção 25.

| ID | Pri. | Requisito / comportamento |
|---|---|---|
| RF01 | P0 | Home responsiva, proposta, navegação, CTAs e links institucionais |
| RF02 | P0 | Catálogo de tradicionais, temáticas e avulsos com detalhes e filtros simples |
| RF03 | P0 | Exibir capacidade, tutoras, duração, indicação, atividades, restrições e preços conforme flag; ocultar no HTML/API pública se desabilitado |
| RF04 | P0 | Comparar até 3 tradicionais selecionados, diferenças explícitas, sem inferência de inclusão |
| RF05 | P0 | Galeria por categoria/álbum, miniaturas, ampliação acessível e somente mídias aprovadas |
| RF06 | P0 | Agenda pública mensal, legenda textual, estados disponível/limitada/indisponível/a consultar, data selecionável |
| RF07 | P0 | Formulário alternativo de orçamento com origem, pacote e data preenchíveis, validação servidor, protocolo após gravação |
| RF08 | P0 | WhatsApp prioritário direto e contextualizado sem formulário obrigatório, link para Instagram, alternativa de copiar mensagem |
| RF09 | P0 | Quem Somos, FAQ, contato, privacidade e canal de remoção/solicitação de direitos |
| RF10 | P0 | Depoimentos e eventos públicos opcionais, publicados apenas quando autorizados |
| RF11 | P0 | Login privado, recuperação e autenticação multifator administrativa |
| RF12 | P0 | Dashboard com próximos eventos, leads pendentes, agenda e atalhos |
| RF13 | P0 | Cadastro, edição, cancelamento, status e bloqueio de eventos, checagem de conflito e histórico |
| RF14 | P0 | Cadastro/edição/ordenação/ativação de pacotes, serviços, atividades e preço, prévia de publicação |
| RF15 | P0 | Upload, categorização, álbuns, metadados, autorizações, publicação e retirada de mídias |
| RF16 | P0 | Gestão de conteúdo (hero, equipe, FAQ, depoimentos, contatos e redes) sem HTML livre |
| RF17 | P0 | Gestão de leads de formulário ou registro manual de atendimento externo, status, notas, filtros, vínculo com evento e abertura de WhatsApp |
| RF18 | P0 | Configurações de agenda, equipe/capacidade, conta, preço global, dados da empresa |
| RF19 | P0 | Auditoria mínima de ações críticas, exclusão/retirada controlada, backup e restauração |
| RF20 | P0 | Notificação administrativa de novo lead (e-mail sem PII desnecessária) e fallback no dashboard |
| RF21 | P1 | Recomendador, sugestões e personalização consultiva |
| RF22 | P1 | Vídeos sob demanda, campanhas, eventos públicos detalhados, relatórios agregados |
| RF23 | P1 | Múltiplos perfis administrativos, sincronização externa se necessidade comprovada |
| RF24 | P2 | Mascote, montagem de experiência, automações avançadas — condicionados a aprovação |

## 7. Requisitos não funcionais

A C01-T01 aplica RNF01–04, RNF07–08 e RNF11–13 à fundação local. A C02-T01 aplica RNF01–04, RNF06 e RNF11 aos fundamentos visuais. Os aceites de RF e RB permanecem pendentes. Consulte os [critérios](../desenvolvimento/criterios-de-aceitacao.md) e o [controle](../desenvolvimento/controle-de-desenvolvimento.md).

| ID | Requisito | Meta/teste inicial |
|---|---|---|
| RNF01 | Responsividade | 320–1440+ px sem rolagem horizontal indevida; tabelas podem ter área rolável sinalizada |
| RNF02 | Acessibilidade | WCAG 2.2 AA como alvo; teclado, foco, semântica, labels, leitores de tela, zoom 200%, reflow 320px, contraste 4,5:1 normal e 3:1 grande e componentes relevantes |
| RNF03 | Interação | Alvos preferenciais 44×44 px, foco visível e não encoberto; mínimo WCAG aplicável 24 px com exceções |
| RNF04 | Movimento | prefers-reduced-motion, sem flashes, sem scroll-jacking, pausar movimento contínuo quando aplicável |
| RNF05 | Performance | LCP ≤2,5s, INP ≤200ms, CLS ≤0,1 no percentil 75 quando dados reais suficientes; Lighthouse mobile como diagnóstico, não garantia |
| RNF06 | Peso | Orçamento inicial de transferência da home ≤1 MB em carga fria típica [R]; hero responsiva alvo ≤250 KB; JS próprio inicial alvo ≤180 KB comprimido; revisar com medições |
| RNF07 | Segurança | HTTPS, MFA, privilégio mínimo, validação servidor, RLS/ACL, proteção contra spam, sessão expira, CSRF quando aplicável, segredo só servidor |
| RNF08 | Privacidade | PII e dados infantis não públicos; mídia com autorização; sem pixels comportamentais de crianças; política clara e fluxo de retirada |
| RNF09 | Confiabilidade | Alvo interno 99,5% mensal (não SLA contratado), fallback de WhatsApp, erros monitorados; agenda desconhecida em falha |
| RNF10 | Recuperação | RPO alvo 24h, RTO alvo 8h úteis [H], backup banco + arquivos, restauração testada antes do lançamento |
| RNF11 | Manutenção | Tipos, migrações versionadas, ambientes separados, dependências fixadas, testes CI e manual da proprietária |
| RNF12 | SEO | HTML indexável, títulos únicos, canonical, sitemap, robots, OG, dados estruturados verdadeiros, admin fora do índice (mas autenticação real) |
| RNF13 | Usabilidade | Conteúdo administrativo em pt-BR; datas DD/MM/AAAA, horário local, BRL; ações destrutivas confirmadas, feedback e prévia |

## 20. Definição do MVP e evoluções

| Fase | Inclui | Não inclui / critério de promoção |
|---|---|---|
| MVP (P0) | Home, catálogo completo aprovado, comparação simples, galeria de fotos, agenda consultiva com estados agregados, orçamento registrado + WhatsApp, FAQ/contato/privacidade; painel login/MFA, dashboard, eventos, catálogo, mídias/autorização, conteúdo, leads, configurações, backups e testes | Sem pagamento/reserva instantânea. Depoimentos e eventos públicos somente se reais e aprovados; se agenda ainda não confiável, publicar estado a consultar, ativar disponibilidade após teste operacional |
| V2 (P1) | Recomendador, vídeos curtos, campanhas sazonais, álbuns mais ricos, consulta de experiências personalizadas, relatórios agregados, perfis admin se necessário | Liberar após 30–60 dias de dados de uso, manutenção estável e aprovação de custo/direitos |
| Futuro (P2) | Mascote, animações elaboradas, integração calendário externo, automações e conteúdo por categoria se necessário | Somente se problema demonstrado e custo justificado |
| Não recomendado agora | E-commerce, pagamento online, login de clientes/crianças, chat IA, CRM complexo, marketplace, jogo, coleta de dados infantis, feed social autoembed | Não resolve gargalo prioritário e eleva privacidade/manutenção; reavaliar apenas com evidências |

**Plano de corte se orçamento limitado:** primeiro home/catálogo/WhatsApp + painel editorial básico; segundo agenda e leads antes de chamar o produto de MVP completo. Não lançar calendário com disponibilidade enganosa. Simplificar comparação para fatos principais e expandir atividades depois, preservando dados corretos nas páginas. Não cortar segurança, autorização ou acessibilidade.
