# AGENTS.md — Diversão Sem Fio Kids

## Escopo e fonte de verdade
Este repositório está em fase de design. Não iniciar código, instalar dependências, provisionar serviços, alterar infraestrutura ou publicar sem tarefa explícita. Trabalhe em pt-BR.
Antes de cada tarefa, leia:
- [Documento mestre](docs/planejamento/documento-mestre.md): escopo P0/P1/P2, catálogo, regras e critérios. Preserve distinção [C]/[R]/[H]/[V].
- [Registro de decisões](docs/decisoes/registro-de-decisoes.md): decisões posteriores prevalecem sobre instruções antigas de processo; não substituem validação comercial.
- [Controle de desenvolvimento](docs/desenvolvimento/controle-de-desenvolvimento.md): estado real do projeto.
- [Inventário](docs/design/inventario-de-telas.md), [design system](docs/design/design-system.md), [fluxos](docs/design/fluxos-do-sistema.md) e [referências HTML](docs/design/referencias-html/README.md).
- [Critérios de aceitação](docs/desenvolvimento/criterios-de-aceitacao.md) e [segurança](docs/arquitetura/seguranca.md).

## Design e implementação quando autorizada
- HTMLs conceituais em docs/design/referencias-html são referências imutáveis por padrão; não copiar posicionamento absoluto para produção. Figma é registro visual, não requisito de auto layout ou protótipo completo.
- Reconstruir componentes reutilizáveis, tokens semânticos, layout fluido, CSS grid/flex e design mobile-first; validar 320, 390, 768, 1024, 1440+ px e navegador interno do Instagram. Sem scroll horizontal indevido. Não limitar responsividade a telas desenhadas.
- Baloo 2/Nunito Sans (licenças a confirmar), creme #FFFDF8, ação #B82F40, coral de marca #FD5757 apenas onde contraste permite, pastéis e texto #24343D. Manter contraste, foco, teclado, labels, estados e reduced motion; alvo WCAG 2.2 AA. Motion conforme docs/design/animacoes.md.
- Arquitetura proposta: Next.js App Router, React, TypeScript, Tailwind/tokens CSS, PostgreSQL/Auth/Storage via Supabase, Vercel. Confirmar versões suportadas, ambiente e dependências antes de iniciar. Não inventar versões ou criar infraestrutura sem autorização.
- Sem reserva automática, checkout, pagamento, login de clientes ou coleta de dados identificáveis de crianças. Orçamento não bloqueia agenda. Confirmação humana; transação para conflitos, projeção pública agregada e desconhecido em falha.
- Preços ocultos por padrão: excluir do HTML/API/metadados públicos quando desativados; não presumir atividades cumulativas. Publicar apenas conteúdo aprovado. Dados de exemplo explicitamente fictícios; fotos somente com autorização adequada. Sem depoimentos falsos ou certificações inventadas.
- MFA e autorização administrativa em servidor, RLS e privilégios mínimos; segredos só no servidor. Não registrar PII em logs/analytics, não versionar credenciais, dados de clientes, fotos identificáveis de menores ou provas de autorização. Repositório público.
- Respeitar código existente, não fazer mudanças fora do escopo, não sobrescrever trabalho de terceiros, preferir diffs pequenos e verificáveis.

## Entrega de cada tarefa
1. Identifique requisito RF/RNF/RB e critérios AC aplicáveis; leia arquivos existentes e apresente plano conciso.
2. Implemente somente o escopo pedido, com validações, estados e testes relevantes.
3. Execute lint, tipos, testes, build e verificações pertinentes quando disponíveis; não declarar teste executado se não rodou. Em tarefas apenas documentais, verificar links e consistência.
4. Registre arquivos alterados, evidências, riscos e pendências em docs/desenvolvimento/controle-de-desenvolvimento.md; decisões novas em docs/decisoes/registro-de-decisoes.md.
5. Não considerar recurso concluído sem critérios de aceitação comprovados; não enviar código para produção sem aprovação.
