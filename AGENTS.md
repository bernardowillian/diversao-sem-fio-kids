# AGENTS.md — Diversão Sem Fio Kids

## Escopo e fonte de verdade
O design inicial está aprovado e versionado (42/42 pranchas); a fundação C01-T01 foi homologada e integrada à main; desenvolvimento incremental por tarefa. Não iniciar código, instalar dependências, provisionar serviços, alterar infraestrutura ou publicar sem tarefa explícita. Trabalhe em pt-BR.
Antes de cada tarefa, leia:
- [Documento mestre](docs/planejamento/documento-mestre.md): escopo P0/P1/P2, catálogo, regras e critérios. Preserve distinção [C]/[R]/[H]/[V].
- [Registro de decisões](docs/decisoes/registro-de-decisoes.md): decisões posteriores prevalecem sobre instruções antigas de processo; não substituem validação comercial.
- [Controle de desenvolvimento](docs/desenvolvimento/controle-de-desenvolvimento.md): estado real do projeto.
- [Inventário](docs/design/inventario-de-telas.md), [design system](docs/design/design-system.md), [fluxos](docs/design/fluxos-do-sistema.md) e [referências HTML](docs/design/referencias-html/README.md).
- [Handoff de desenvolvimento](docs/design/handoff-desenvolvimento.md): referências aprovadas, limites e próximos ciclos.
- [Critérios de aceitação](docs/desenvolvimento/criterios-de-aceitacao.md) e [segurança](docs/arquitetura/seguranca.md).

## Design e implementação quando autorizada
- HTMLs conceituais em docs/design/referencias-html são referências imutáveis por padrão; não copiar posicionamento absoluto para produção. Figma é registro visual, não requisito de auto layout ou protótipo completo.
- Reconstruir componentes reutilizáveis, tokens semânticos, layout fluido, CSS grid/flex e design mobile-first; validar 320, 390, 768, 1024, 1440+ px e navegador interno do Instagram. Sem scroll horizontal indevido. Não limitar responsividade a telas desenhadas.
- Baloo 2/Nunito Sans (WOFF2 latino local sob SIL OFL 1.1 conforme D29), creme #FFFDF8, ação #B82F40, coral de marca #FD5757 apenas onde contraste permite, pastéis e texto #24343D. Manter contraste, foco, teclado, labels, estados e reduced motion; alvo WCAG 2.2 AA. Motion conforme docs/design/animacoes.md.
- Arquitetura proposta: Next.js App Router, React, TypeScript, Tailwind/tokens CSS, PostgreSQL/Auth/Storage/Edge Functions via Supabase; hospedagem comercial a validar, priorizar opções gratuitas conforme [infraestrutura e custos](docs/arquitetura/infraestrutura-e-custos.md). Não usar Vercel Hobby em produção comercial. Não contratar serviços pagos ou criar infraestrutura sem autorização; sem servidor dedicado. Confirmar versões suportadas, ambiente e dependências antes de iniciar. Não inventar versões ou criar infraestrutura sem autorização.
- Sem reserva automática, checkout, pagamento, login de clientes ou coleta de dados identificáveis de crianças. Orçamento não bloqueia agenda. Confirmação humana; transação para conflitos, projeção pública agregada e desconhecido em falha.
- Preços ocultos por padrão: excluir do HTML/API/metadados públicos quando desativados; não presumir atividades cumulativas. Publicar apenas conteúdo aprovado. Dados de exemplo explicitamente fictícios; fotos somente com autorização adequada. Sem depoimentos falsos ou certificações inventadas.
- MFA e autorização administrativa em servidor, RLS e privilégios mínimos; segredos só no servidor. Não registrar PII em logs/analytics, não versionar credenciais, dados de clientes, fotos identificáveis de menores ou provas de autorização. Repositório privado; manter as mesmas restrições de dados sensíveis.
- Respeitar código existente, não fazer mudanças fora do escopo, não sobrescrever trabalho de terceiros, preferir diffs pequenos e verificáveis.

- Diretriz vigente (D22): WhatsApp é o canal principal de contato, orçamento e negociação. CTAs de orçamento levam diretamente à conversa com mensagem contextualizada e editável, sem exigir cadastro, formulário ou gravação de lead; não enviar mensagens automaticamente. Formulário registrado permanece alternativa opcional para quem preferir retorno da equipe, com WhatsApp destacado antes e depois. O painel organiza leads de formulário e permite registro manual de contatos recebidos pelo WhatsApp, notas/status e conversão manual em evento; não é chat, CRM complexo, checkout nem negociação dentro do site. Clique no WhatsApp não prova envio ou contratação. Não incluir PII de crianças, telefone do responsável ou observações privadas em URLs/analytics. O número da empresa precisa ser validado. Disponibilidade é indicativa; confirmação humana.
- Pranchas são referências iniciais evolutivas; alterações justificadas durante implementação são permitidas, com registro de decisão, revisão de requisitos e aprovação quando houver mudança relevante de escopo ou negócio. Preservar originais como histórico e identificar divergências no inventário. A definição final de hospedagem do frontend fica para a etapa final do projeto; desenvolver localmente e evitar acoplamento desnecessário ao provedor.

## Fluxo obrigatório de Pull Requests (D27)

- Codex implementa exclusivamente a tarefa autorizada em branch própria, a partir da main atualizada, preservando alterações locais existentes. Usar uma branch por tarefa (ex.: feat/c01-t01-fundacao); se já existir trabalho da tarefa, reutilizar a branch e o PR, sem duplicar ou descartar mudanças.
- Nunca fazer push direto de implementação para main, merge, auto-merge, force push, deploy ou contratação. Codex deve commitar, publicar a branch e abrir PR com base main, usando a autenticação disponível; se bloqueado, reportar erro e passos para concluir manualmente, sem pedir segredos na conversa.
- PR deve conter ID da tarefa, escopo, arquivos/decisões, resultados reais de testes, critérios atendidos ou pendentes, riscos, passos de homologação local e link. Atualizar documentação afetada no mesmo PR. Não declarar homologação ou merge antes dos fatos.
- Solicitante encaminha relatório e link do PR ao ChatGPT. ChatGPT revisa diff real, checagens, escopo, segurança, documentação e pendências. Correções retornam ao Codex no mesmo PR. Solicitante testa e homologa. Somente após autorização explícita do solicitante, ChatGPT pode verificar novamente estado, SHA revisado, checagens e conflitos e executar merge se apto; não contornar proteção ou ignorar bloqueios. Se o PR mudou após revisão/homologação, reavaliar alterações antes do merge.
- Próxima tarefa só após merge verificado e controle atualizado. Modelo e esforço recomendados informados por tarefa: Sol Médio por padrão, Luna/Baixo para tarefas simples quando disponível; aumentar esforço ou usar Astra apenas quando complexidade justificar. Sem economizar à custa de testes e segurança.

## Entrega de cada tarefa
1. Identifique requisito RF/RNF/RB e critérios AC aplicáveis; leia arquivos existentes e apresente plano conciso.
2. Implemente somente o escopo pedido, com validações, estados e testes relevantes.
3. Execute lint, tipos, testes, build e verificações pertinentes quando disponíveis; não declarar teste executado se não rodou. Em tarefas apenas documentais, verificar links e consistência.
4. Atualize na mesma entrega todos os documentos afetados, inclusive documento mestre, extratos temáticos, requisitos, inventário e roadmap quando aplicável; revise contradições, links e status. Marque material histórico como tal, sem instruções obsoletas vigentes. Registre arquivos alterados, evidências, riscos e pendências em docs/desenvolvimento/controle-de-desenvolvimento.md; decisões novas em docs/decisoes/registro-de-decisoes.md.
5. Não considerar recurso concluído sem critérios de aceitação comprovados; não enviar código para produção sem aprovação.
