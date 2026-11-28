# Diversão Sem Fio Kids

Vitrine digital de recreação infantil e painel de gestão. Design inicial aprovado; em preparação para a engenharia de prompts e desenvolvimento. Nenhuma aplicação de produção implementada.

## Comece aqui

- [Instruções para agentes e Codex](AGENTS.md)
- [Documento mestre](docs/planejamento/documento-mestre.md)
- [Inventário de telas](docs/design/inventario-de-telas.md)
- [Design system](docs/design/design-system.md)
- [Referências HTML](docs/design/referencias-html/README.md)
- [Controle de desenvolvimento](docs/desenvolvimento/controle-de-desenvolvimento.md)
- [Registro de decisões](docs/decisoes/registro-de-decisoes.md)

## Status atual

42 de 42 pranchas produzidas, aprovadas pelo solicitante para referência visual e versionadas. 10 primeiras importadas no Figma, demais importações não confirmadas. Aprovação de design não equivale à validação comercial pela proprietária. HTMLs são mockups estáticos, não código de produção.

## Escopo

Site público com catálogo, comparação, galeria, agenda indicativa e solicitação de orçamento; administração privada para catálogo, agenda, mídia, conteúdo e leads. Sem checkout, pagamento ou reserva automática no MVP.

Diretriz vigente (D22): WhatsApp é o canal principal de contato, orçamento e negociação. CTAs de orçamento levam diretamente à conversa com mensagem contextualizada e editável, sem exigir cadastro, formulário ou gravação de lead; não enviar mensagens automaticamente. Formulário registrado permanece alternativa opcional para quem preferir retorno da equipe, com WhatsApp destacado antes e depois. O painel organiza leads de formulário e permite registro manual de contatos recebidos pelo WhatsApp, notas/status e conversão manual em evento; não é chat, CRM complexo, checkout nem negociação dentro do site. Clique no WhatsApp não prova envio ou contratação. Não incluir PII de crianças, telefone do responsável ou observações privadas em URLs/analytics. O número da empresa precisa ser validado. Disponibilidade é indicativa; confirmação humana.

## Segurança

Este repositório está privado (confirmado em 28/11/2026). Mesmo assim, não inclua segredos, dados de clientes, fotografias identificáveis de menores, evidências de autorização, backups ou informações operacionais privadas. Consulte as pendências do documento mestre antes de publicar o site.

## Diretriz de custo e documentação

Priorizar serviços gratuitos compatíveis com uso comercial; Supabase para banco e serviços gerenciados, domínio pago por um ano, hospedagem comercial a validar. Ver [infraestrutura e custos](docs/arquitetura/infraestrutura-e-custos.md). Atualizar documentos afetados em cada entrega; não deixar instruções vigentes contraditórias.

## Próxima etapa

Preparar a engenharia de prompts por ciclos com critérios de aceitação e autorização explícita antes de iniciar implementação incremental com Codex. Consultar [handoff de desenvolvimento](docs/design/handoff-desenvolvimento.md).
