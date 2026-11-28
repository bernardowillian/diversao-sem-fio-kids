# Modelagem conceitual de dados

> Diretriz vigente (D22): WhatsApp é o canal principal de contato, orçamento e negociação. CTAs de orçamento levam diretamente à conversa com mensagem contextualizada e editável, sem exigir cadastro, formulário ou gravação de lead; não enviar mensagens automaticamente. Formulário registrado permanece alternativa opcional para quem preferir retorno da equipe, com WhatsApp destacado antes e depois. O painel organiza leads de formulário e permite registro manual de contatos recebidos pelo WhatsApp, notas/status e conversão manual em evento; não é chat, CRM complexo, checkout nem negociação dentro do site. Clique no WhatsApp não prova envio ou contratação. Não incluir PII de crianças, telefone do responsável ou observações privadas em URLs/analytics. O número da empresa precisa ser validado. Disponibilidade é indicativa; confirmação humana.


> Extratos do [documento mestre vigente](../planejamento/documento-mestre.md), preservados para consulta temática. O documento mestre e as decisões posteriores são as referências normativas; hipóteses e pendências não são regras comerciais aprovadas. 

## 19. Modelagem inicial do banco de dados (conceitual, sem SQL)

Usar UUID, `created_at`, `updated_at`, status e trilha de autoria quando pertinente. P = projeção pública de conteúdo publicado; R = restrito/admin; S = arquivo/documento sensível, acesso mais limitado. Entidades em inglês apenas como sugestão de nomenclatura. Valores nulos representam desconhecido, nunca 0 fictício.

| Entidade | Atributos-chave | Relações e regras | Visibilidade |
|---|---|---|---|
| admin_profiles | user_id (Auth), display_name, role, active | 1:1 usuário Auth; papel controlado servidor; owner/editor futuro | R |
| catalog_items | id, type (traditional/thematic/standalone), slug, name, description, min/max_children nullable, tutors_required nullable, duration_min nullable, price_cents nullable, show_price, indication, conditions, status, sort | Unifica pacote/serviço mantendo tipo; 1:N versões/mídias, N:N atividades; preços só na projeção se permitido | R + P |
| activities | id, category_id, name, description, kind (activity/game), status | N:N itens, não presumir equivalências | R + P |
| catalog_item_activities | item_id, activity_id, quantity_note, inclusion_note, sort | PK composta, especificidades de cada pacote | R + P |
| categories | id, scope (catalog/media), slug, title, sort, status | 1:N atividades; N:N mídias se necessário | R + P |
| quote_requests | id, protocol, adult_name, phone, city, event_type, requested_date nullable, time_preference, children_count nullable, age_band nullable, item_id nullable, notes, status, source, idempotency_key, created_at | N:1 item opcional, 1:N interações, 0:N eventos conforme regra; PII privada | R |
| quote_history | id, quote_id, status_from/to, note, actor_id, timestamp | N:1 lead; auditoria de atendimento | R |
| teams / resources | id, label, kind (team/tutor/equipment), capacity, active | Recursos exclusivos ou capacidade; membros/equipamentos conforme operação | R |
| resource_members | team_id, resource_id | N:N se alocar tutoras individualmente; evitar contar a mesma pessoa duas vezes | R |
| availability_rules | id, resource_id nullable, weekday, start_local, end_local, timezone, effective_from/to | Horários recorrentes, janelas e exceções; fonte de cálculo | R |
| availability_blocks | id, resource_id nullable, start_at, end_at, reason, created_by | Bloqueio geral ou recurso; conflito com evento confirmado deve ser resolvido | R |
| events | id, quote_id nullable, item_id nullable, package_snapshot, agreed_price_cents nullable, status, start_at/end_at, buffer_before/after, adult_name/contact, location_private, children_count, notes | N:1 lead/item; N:N recursos; snapshot histórico; não expor anônimo | R |
| event_resources | event_id, resource_id, units, interval_start/end | N:N; restrições e transação anti-concorrência; checar capacidade e membros sobrepostos | R |
| public_availability | day, scope/item opcional, status, generated_at, expires_at | Projeção/resultado derivado, sem ligação pública com evento individual; recomputar/invalidate | P |
| public_events | id, title, summary, public_location, start_at, end_at, status | Objeto editorial separado, somente evento público aprovado | R + P |
| albums | id, title, slug, description, cover_media_id, status, sort | N:N mídia via album_media; capa aprovada | R + P |
| media | id, type, storage_key_private, derivative_key, mime, width/height, duration, alt, caption, origin, rights_state, publication_state | 1:N consentimentos; N:N álbum/categorias/catálogo; apenas derivado autorizado | R + P filtrada |
| media_authorizations | id, media_id, guardian_authorization_ref, scope, purpose, legal_basis, status, granted_at, expires_at nullable, withdrawn_at, evidence_key | Uma mídia pode exigir várias autorizações; todas necessárias válidas; prova privada, minimizar identificação | S |
| album_media / catalog_media / media_categories | respectivos IDs + sort/role | Junções N:N; consistência de publicação | R + P filtrada |
| team_members_public | id, display_name, role_label, approved_bio, approved_media_id, status, sort | Separado de recursos operacionais e usuários; nenhum dado pessoal desnecessário | R + P |
| testimonials | id, approved_name, quote_text, source_private, authorization_ref, approved_at, status | Só texto real autorizado, origem e evidência não públicas | R + P filtrada |
| faqs | id, question, answer, status, sort | Resposta aprovada, sem pendências publicadas | R + P |
| site_content | id, section_key, title, body_structured, media_id nullable, status, revision | Seções estruturadas, preview e revisão; sanitização | R + P |
| site_settings | brand/contact/social, region, price_visibility, timezone, agenda_config, privacy_version, flags | Separar settings públicos/privados; segredos fora do DB de conteúdo | R + P filtrada |
| audit_log | id, actor, action, entity_type/id, occurred_at, change_summary | Append-only para app, acesso restrito; sem cópia de dados sensíveis | R |
| privacy_requests | id, contact, type, received_at, status, resolved_at, evidence_private | Solicitações de acesso/retirada/exclusão; acesso limitado | S |

**Diagrama lógico resumido:** Admin → cria/edita → Catálogo ↔ Atividades; Lead → Evento ↔ Recursos; Recursos → Regras/Bloqueios; Evento/Regras/Bloqueios → Disponibilidade agregada; Mídia ↔ Álbum/Catálogo/Categoria; Mídia → Autorizações; Conteúdo/Equipe/Depoimentos/FAQ → Projeções publicadas. RLS/ACL por papel e estado, não só autenticação. Índices em slug/status, datas/status e intervalos de recursos, lead status/data. Integridade: capacidade min ≤ max, duração positiva, fim > início, preço não negativo, unicidade de slug/protocolo/idempotência, FKs; arquivamento em vez de cascata de exclusão de histórico. Proteção transacional de agenda e histórico de preço; políticas de retenção e exclusão testadas. A modelagem é inicial e deve ser revisada com operação real antes de migrações.

Registro manual de leads WhatsApp: reutilizar quote_requests com source que distinga formulário e registro manual; campos não informados podem ser nulos conforme validação específica do fluxo. Idempotência exigida para envio público; registro manual não presume envio ou coleta automática de conversa. Revisar constraints/migrações quando implementar.
