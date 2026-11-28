# Handoff de desenvolvimento — design inicial

Data: 28/11/2026. 42 pranchas estáticas aprovadas visualmente pelo solicitante e versionadas (16 desktop públicas, 17 desktop administrativas, 9 mobile). Figma é registro visual; 10 importações confirmadas, demais não verificadas. Aprovação visual não equivale a aprovação comercial, jurídica, implementação ou teste funcional.

## Referências vigentes

- [Documento mestre](../planejamento/documento-mestre.md) e [decisões](../decisoes/registro-de-decisoes.md): regras, requisitos, prioridades e pendências.
- [Inventário](inventario-de-telas.md): relaciona as 42 pranchas, rotas e estados; [HTMLs](referencias-html/README.md) são referências estáticas, não código de produção.
- [Design system](design-system.md), [fluxos](fluxos-do-sistema.md), [animações](animacoes.md).
- [AGENTS.md](../../AGENTS.md), [critérios de aceitação](../desenvolvimento/criterios-de-aceitacao.md), [infraestrutura e custos](../arquitetura/infraestrutura-e-custos.md), [controle](../desenvolvimento/controle-de-desenvolvimento.md).

## Diretrizes para a implementação

- Vitrine com WhatsApp como canal principal de negociação, sem formulário obrigatório, checkout, reserva automática ou chat interno. Formulário é alternativa opcional. Agenda indicativa, confirmação humana e registro manual de contatos externos no painel. Ajustar hierarquia dos HTMLs 01–35 à decisão D22; mobile 36–42 já considera essa prioridade.
- Reconstruir componentes e layout fluido, mobile-first, com testes nas larguras 320/390/768/1024/1440+ px. Não transportar posições absolutas das pranchas para produção. Implementar estados e acessibilidade, inclusive em módulos sem prancha mobile própria.
- Preservar identidade e referências originais, mas aceitar melhorias justificadas no design, registrando impacto e decisões em cada tarefa. Atualizar todos os documentos afetados; Git preserva histórico.
- Supabase como banco e serviços gerenciados conforme arquitetura; desenvolvimento local primeiro, custo mínimo, portabilidade e definição da hospedagem comercial na etapa final. Nenhum serviço pago sem autorização.
- Conteúdo real, número de WhatsApp, preços, políticas comerciais, logo, fotos autorizadas, regras de agenda e privacidade ainda precisam de validação antes de publicar. Não inventar informações; não incluir dados privados ou fotos identificáveis de menores no repositório.

## Ciclos propostos para engenharia de prompts (não executados)

1. Fundação e configuração: inspecionar repo, confirmar versões suportadas, estrutura, ambiente local e ferramentas de qualidade.
2. Design system em código: tokens, tipografia, componentes, shells, acessibilidade e motion.
3. Vitrine pública: home, catálogo, detalhes, comparação, galeria, agenda indicativa, WhatsApp e formulário opcional; dados fictícios explícitos enquanto necessário.
4. Banco e Supabase: modelo, migrações, dados, RLS, políticas e contratos.
5. Autenticação e painel: login/MFA, gestão administrativa, acesso privado.
6. Integrações e regras: leads, agenda transacional, mídia/autorização, publicação e notificações.
7. Animações e refinamento visual.
8. Testes, segurança, desempenho e validação comercial.
9. Hospedagem e publicação: avaliar custos, termos, compatibilidade, backups, domínio e go/no-go.

Dividir em tarefas pequenas com requisitos, dependências e critérios de aceitação. Autorização para produzir o design não é autorização para provisionar serviços ou iniciar código. Nenhum ciclo de implementação iniciado.
