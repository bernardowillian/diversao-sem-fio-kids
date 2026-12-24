> **Documento histórico, não vigente.** Fluxo, papéis e sequência superados pelas D34 e D35. [Índice do histórico](../HISTORY.md) · [Acompanhamento](../ACOMPANHAMENTO.md)

# Handoff de desenvolvimento — design inicial

Data: 28/11/2026. 42 pranchas estáticas aprovadas visualmente pelo solicitante e versionadas (16 desktop públicas, 17 desktop administrativas, 9 mobile). Figma é registro visual; 10 importações confirmadas, demais não verificadas. Aprovação visual não equivale a aprovação comercial, jurídica, implementação ou teste funcional.

## Referências vigentes

- [Documento mestre](documento-mestre-v1.2.md) e [decisões](../DECISOES.md): regras, requisitos, prioridades e pendências.
- [Inventário](../design/inventario-de-telas.md): relaciona as 42 pranchas, rotas e estados; [HTMLs](../design/referencias-html/README.md) são referências estáticas, não código de produção.
- [Design system](../design/design-system.md), [fluxos](../design/fluxos.md), [animações](../design/design-system.md).
- [AGENTS.md](../../AGENTS.md), [critérios de aceitação](../produto/requisitos-e-aceite.md), [infraestrutura e custos](../arquitetura/infraestrutura-e-custos.md), [controle](controle-de-desenvolvimento.md).

## Diretrizes para a implementação

- Vitrine com WhatsApp como canal principal de negociação, sem formulário obrigatório, checkout, reserva automática ou chat interno. Formulário é alternativa opcional. Agenda indicativa, confirmação humana e registro manual de contatos externos no painel. Ajustar hierarquia dos HTMLs 01–35 à decisão D22; mobile 36–42 já considera essa prioridade.
- Reconstruir componentes e layout fluido, mobile-first, com testes nas larguras 320/390/768/1024/1440+ px. Não transportar posições absolutas das pranchas para produção. Implementar estados e acessibilidade, inclusive em módulos sem prancha mobile própria.
- Preservar identidade e referências originais, mas aceitar melhorias justificadas no design, registrando impacto e decisões em cada tarefa. Atualizar todos os documentos afetados; Git preserva histórico.
- Supabase como banco e serviços gerenciados conforme arquitetura; desenvolvimento local primeiro, custo mínimo, portabilidade e definição da hospedagem comercial na etapa final. Nenhum serviço pago sem autorização.
- Conteúdo real, número de WhatsApp, preços, políticas comerciais, logo, fotos autorizadas, regras de agenda e privacidade ainda precisam de validação antes de publicar. Não inventar informações; não incluir dados privados ou fotos identificáveis de menores no repositório.

## Sequência de implementação

1. Fundação e configuração local C01-T01, concluída, homologada e integrada à main. Evidências no [controle de desenvolvimento](controle-de-desenvolvimento.md).
2. Design system em código. Os fundamentos da C02-T01 têm [prévia local](../../README.md#execução-local) e aguardam revisão e homologação. Componentes e estruturas de navegação seguem em tarefas próprias.
3. Vitrine pública: home, catálogo, detalhes, comparação, galeria, agenda indicativa, WhatsApp e formulário opcional; dados fictícios explícitos enquanto necessário.
4. Banco e Supabase: modelo, migrações, dados, RLS, políticas e contratos.
5. Autenticação e painel: login/MFA, gestão administrativa, acesso privado.
6. Integrações e regras: leads, agenda transacional, mídia/autorização, publicação e notificações.
7. Animações e refinamento visual.
8. Testes, segurança, desempenho e validação comercial.
9. Hospedagem e publicação: avaliar custos, termos, compatibilidade, backups, domínio e go/no-go.

Dividir em tarefas pequenas com requisitos, dependências e critérios de aceitação. Cada nova tarefa de implementação e cada provisionamento dependem de autorização.

## Fluxo obrigatório de Pull Requests (D27)

- Codex implementa exclusivamente a tarefa autorizada em branch própria, a partir da main atualizada, preservando alterações locais existentes. Usar uma branch por tarefa (ex.: feat/c01-t01-fundacao); se já existir trabalho da tarefa, reutilizar a branch e o PR, sem duplicar ou descartar mudanças.
- Nunca fazer push direto de implementação para main, merge, auto-merge, force push, deploy ou contratação. Codex deve commitar, publicar a branch e abrir PR com base main, usando a autenticação disponível; se bloqueado, reportar erro e passos para concluir manualmente, sem pedir segredos na conversa.
- PR deve conter ID da tarefa, escopo, arquivos/decisões, resultados reais de testes, critérios atendidos ou pendentes, riscos, passos de homologação local e link. Atualizar documentação afetada no mesmo PR. Não declarar homologação ou merge antes dos fatos.
- Solicitante encaminha relatório e link do PR ao ChatGPT. ChatGPT revisa diff real, checagens, escopo, segurança, documentação e pendências. Correções retornam ao Codex no mesmo PR. Solicitante testa e homologa. Somente após autorização explícita do solicitante, ChatGPT pode verificar novamente estado, SHA revisado, checagens e conflitos e executar merge se apto; não contornar proteção ou ignorar bloqueios. Se o PR mudou após revisão/homologação, reavaliar alterações antes do merge.
- Próxima tarefa só após merge verificado e controle atualizado. Modelo e esforço recomendados informados por tarefa: Sol Médio por padrão, Luna/Baixo para tarefas simples quando disponível; aumentar esforço ou usar Astra apenas quando complexidade justificar. Sem economizar à custa de testes e segurança.
