# Critérios de aceitação e checklist

> Diretriz vigente (D22): WhatsApp é o canal principal de contato, orçamento e negociação. CTAs de orçamento levam diretamente à conversa com mensagem contextualizada e editável, sem exigir cadastro, formulário ou gravação de lead; não enviar mensagens automaticamente. Formulário registrado permanece alternativa opcional para quem preferir retorno da equipe, com WhatsApp destacado antes e depois. O painel organiza leads de formulário e permite registro manual de contatos recebidos pelo WhatsApp, notas/status e conversão manual em evento; não é chat, CRM complexo, checkout nem negociação dentro do site. Clique no WhatsApp não prova envio ou contratação. Não incluir PII de crianças, telefone do responsável ou observações privadas em URLs/analytics. O número da empresa precisa ser validado. Disponibilidade é indicativa; confirmação humana.


> Extratos do [documento mestre vigente](../planejamento/documento-mestre.md), preservados para consulta temática. O documento mestre e as decisões posteriores são as referências normativas; hipóteses e pendências não são regras comerciais aprovadas. O checklist original inclui montagem nativa no Figma e protótipo completo; a decisão posterior simplifica apenas essas exigências de design. Os critérios funcionais, de responsividade, acessibilidade, segurança e lançamento permanecem.

## 25. Critérios de aceitação (MVP)

Testes de aceite devem ser reproduzíveis; evidências com dados fictícios e sem fotos reais de menores em ambiente de teste. A C01-T01 usa os [critérios F01–F06](../prompts/ciclo-01-fundacao.md#5-critérios-de-aceite-específicos-c01-t01). AC17, AC19, AC20 e AC21 orientam parcialmente as checagens de base. Os aceites do MVP permanecem pendentes. A C02-T01 usa os critérios DS01–DS06 do [prompt da tarefa](../prompts/c02-t01-design-foundations.md) e cobre parcialmente AC17 e AC18. As [evidências locais](controle-de-desenvolvimento.md) registram o recorte de cada tarefa.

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

---

## Critérios complementares D22

- AC22: em Home, detalhe, comparação e agenda, CTA abre WhatsApp com contexto de pacote/data editável, sem formulário obrigatório, sem envio automático e sem alegar lead criado/reserva. Alternativa acessível de copiar mensagem e formulário opcional.
- AC23: lead recebido por WhatsApp pode ser registrado manualmente por admin autorizado, com origem e notas mínimas, sem conversa interna; conversão manual revalida conflitos. Clique isolado não cria lead.
