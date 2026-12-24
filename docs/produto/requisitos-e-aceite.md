# Requisitos e critérios de aceitação

Fonte canônica dos requisitos (RF, RNF), das fases do MVP e dos aceites (AC). Origem: seções 6, 7, 20, 25 e 26 do [documento mestre v1.2](../historico/documento-mestre-v1.2.md) e critérios complementares D22. A ordem de desenvolvimento pode mudar (D35) sem excluir requisitos.

## Situação

| Recorte | Situação |
|---|---|
| RF01–RF24 e regras de negócio | Planejados. Nenhum aceite funcional concluído |
| RNF01–04, RNF07–08, RNF11–13 | Aplicados à base local na C01-T01; cobertura parcial de AC17, AC19, AC20 e AC21 |
| RNF01–04, RNF06, RNF11 | Aplicados aos fundamentos visuais na C02-T01; cobertura parcial de AC17 e AC18 |

Critérios específicos das entregas concluídas: [F01–F06](../historico/prompts/ciclo-01-fundacao.md#5-critérios-de-aceite-específicos-c01-t01) e [DS01–DS06](../historico/prompts/c02-t01-design-foundations.md).

## 6. Requisitos funcionais

P0 = indispensável para MVP; P1 = V2; P2 = futuro/opcional. A aceitação detalhada está na [seção 25](#25-critérios-de-aceitação-mvp).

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

## 25. Critérios de aceitação (MVP)

Testes de aceite devem ser reproduzíveis; evidências com dados fictícios e sem fotos reais de menores em ambiente de teste. A cobertura de cada entrega está na tabela de situação acima.

| ID / requisitos | Dado / quando | Então |
|---|---|---|
| AC01 RF01–03 | Visitante em 390px, vindo da bio | Entende recreação, vê CTA, chega a detalhe de pacote sem cadastro; sem rolagem horizontal |
| AC02 RF02–04 | 5 tradicionais, 2 temáticas, 8 avulsos aprovados | Todos acessíveis no catálogo; fatos e matriz correspondem às fontes validadas; comparar 2–3, não presume cumulatividade |
| AC03 RF03/14 | Preço oculto global ou por item | Nenhum valor aparece em HTML, API pública, OG ou dados estruturados; “Consulte o valor”; admin mantém preço |
| AC04 RF05/15 | Upload sem autorização necessária | Publicar bloqueado; upload privado, sem URL anônima; após aprovação exibe só derivado adequado |
| AC05 RF05/15 | Retirar mídia publicada | Não aparece em lista/álbum/hero; novas entregas bloqueadas, cache expurgado conforme estratégia, ação registrada |
| AC06 RF06/13/18 | Agenda sem configuração ou falha | Estado a consultar e contato, nunca “livre”; dias passados não consultáveis; sem PII em resposta |
| AC07 RF06/13 | 2 eventos em horários não sobrepostos, recurso suficiente | Ambos confirmáveis; calendário agregado atualizado; evento particular não aparece com título/local |
| AC08 RF13 | 2 confirmações concorrentes para recurso único e intervalo sobreposto | No máximo uma confirmação; outra recebe conflito; nenhum estado parcial |
| AC09 RF13 | Cancelar evento confirmado | Libera recursos conforme regra; preserva histórico e invalida disponibilidade |
| AC10 RF07/08 | Formulário alternativo válido com data/pacote | Lead privado gravado uma vez, protocolo exibido, mensagem “não é reserva”; WhatsApp destacado e contextualizado |
| AC11 RF07 | Rede falha ou envio duplo | Não inventa protocolo; preserva campos, retry idempotente, alternativa WhatsApp |
| AC12 RF08 | WhatsApp não abre no navegador interno | Link alternativo/cópia da mensagem, sem afirmar envio; telefone oficial validado |
| AC13 RF09/10/16 | FAQ/depoimento não aprovado | Não aparece no site; história sem credenciais inventadas; privacidade/direitos disponíveis |
| AC14 RF11–19 | Anônimo ou autenticado sem papel admin tenta rota/API/storage | Acesso negado, sem PII; testes também de URL direta/alteração de ID; login e MFA funcionam |
| AC15 RF12/14/16 | Proprietária edita preço, texto e horário | Consegue salvar, pré-visualizar e publicar sem código; mensagens claras, atualização no site |
| AC16 RF17/20 | Lead novo e notificação falha | Lead aparece no dashboard, erro registrado; atendimento e conversão manual; não duplica evento |
| AC17 RNF01–04 | Teclado, leitor, zoom 200%, 320px, reduced motion | Navegação, modal, calendário e formulário funcionam; foco visível/restaurado, contraste e rótulos, sem movimento não essencial |
| AC18 RNF05–06 | Home no mobile com rede limitada | Imagens dimensionadas, sem autoplay, orçamento de peso medido; metas de laboratório e monitoramento real configurado |
| AC19 RNF07–10 | Testes de segurança e restauração | Sem falhas críticas de acesso/spam; backup banco + mídia restaura em ambiente seguro; alertas sem PII |
| AC20 RNF12 | Busca, sitemap e links de compartilhamento | Só publicados indexáveis; admin fora de índice; SEO não inventa localização/avaliação |
| AC21 RNF13 | Campos inválidos, sessão expirada, vazio e erro | Mensagem por campo, sem perda de dados indevida, login seguro, nenhum falso sucesso |

Gate de lançamento: P0 e testes AC01–21 aprovados (módulos condicionais testados ocultos), sem bugs críticos ou vazamentos, conteúdo validado, proprietária treinada, domínio/contas sob controle da empresa, backup/rollback ensaiados. Documentar exceções não críticas, responsável e prazo de correção.

## 26. Checklist geral do projeto

- [ ] Aprovar documento, MVP, responsabilidades e orçamento de infraestrutura.
- [ ] Confirmar dados comerciais, catálogo e discrepâncias; preços e regras de exibição.
- [ ] Validar segurança aquática, idade, materiais, alergias, condições, contratação e deslocamento.
- [ ] Confirmar agenda, capacidade simultânea, buffers, equipes, horários e regra de confirmação.
- [ ] Obter logo original, licenças, fotos próprias e autorizações; inventário de mídias.
- [ ] Definir bases legais, aviso LGPD, política de imagem/retirada, retenção e contatos.
- [ ] Aprovar sitemap, jornadas e wireframes públicos/admin; testar com adultos.
- [ ] Aprovar direção artística, paleta/contraste, fontes e nível de movimento.
- [ ] Montar design system, variantes, estados e protótipo Figma desktop/mobile.
- [ ] Revisar protótipo com proprietária e incorporar feedback; congelar escopo MVP.
- [ ] Confirmar stack, domínio, contas, titularidade e ambientes; estimar após descoberta.
- [ ] Implementar modelo de dados, migrações, auth/MFA e políticas de acesso.
- [ ] Desenvolver público e admin com dados aprovados; validar projeções de preço/agenda.
- [ ] Implementar leads, notificação, links WhatsApp, regras transacionais e fallback.
- [ ] Implementar galeria com autorização, retirada, otimização e cache revogável.
- [ ] Testar funcionalidades e concorrência, segurança, privacidade, a11y e performance.
- [ ] Configurar SEO, analytics minimizado, observabilidade, alertas e backups de banco/arquivos.
- [ ] Testar recuperação, rollback e retirada de mídia; revisar checklist de aceitação.
- [ ] Treinar proprietária, publicar após aprovação, smoke test e monitoramento.
- [ ] Revisar métricas e operação em 30–60 dias; decidir V2 por evidências.

Os itens do checklist sobre montagem e protótipo no Figma foram superados pela D11; os demais continuam válidos.

## Critérios complementares D22

- AC22: em Home, detalhe, comparação e agenda, CTA abre WhatsApp com contexto de pacote/data editável, sem formulário obrigatório, sem envio automático e sem alegar lead criado/reserva. Alternativa acessível de copiar mensagem e formulário opcional.
- AC23: lead recebido por WhatsApp pode ser registrado manualmente por admin autorizado, com origem e notas mínimas, sem conversa interna; conversão manual revalida conflitos. Clique isolado não cria lead.
