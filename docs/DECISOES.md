# Registro de decisões

Fonte canônica das decisões. Decisões posteriores prevalecem sobre as anteriores; as linhas antigas são preservadas e não substituem validação comercial. Menções a ferramentas, papéis e documento mestre em D14 e D27 foram superadas pelas D32 e D34. A visibilidade privada citada em D17 e D30 foi superada pela D37.

| ID | Decisão | Estado |
|---|---|---|
| D01–D10 | Decisões propostas no Anexo B do documento mestre: vitrine sem checkout, mobile-first, agenda indicativa, scrapbook, coral escuro acessível, preço oculto, stack proposta, adiar feed/vídeo/mascote, mídia autorizada e catálogo não cumulativo | Referência de planejamento; validações comerciais e técnicas pendentes |
| D11 | Figma reduzido a registro visual e organização das telas; não aprofundar componentes, Auto Layout, variáveis avançadas ou protótipo totalmente interativo | Aprovada pelo solicitante |
| D12 | HTML/CSS conceituais independentes, importáveis pelo html.to.design; não são código de produção | Aprovada |
| D13 | Inventário inicial 42 pranchas: 10 iniciais, 11 complementares públicas, 14 admin, 7 mobile prioritárias | Aprovada como plano visual; não equivale a 42 rotas |
| D14 | GitHub será fonte principal de documentação compartilhada entre ChatGPT e Codex. HTMLs em docs/design/referencias-html, separados da aplicação. Fontes do projeto ChatGPT complementam o repositório | Aprovada |
| D15 | Pranchas 01–21 aprovadas visualmente; importação 01–10 confirmada; 11–21 não confirmadas | Aprovada visualmente pelo solicitante |
| D16 | Estrutura inicial na branch main de repositório vazio; diretórios de implementação apenas reservados; sem código ou infraestrutura | Decisão operacional para cumprir pedido de estruturação |
| D17 | Repositório era público na estruturação inicial. Tornou-se privado em 28/11/2026, conforme verificação; restrições a segredos, fotos identificáveis de menores, dados privados e evidências de autorização continuam | Atualizada. A visibilidade privada foi superada pela D37; a restrição sobre fotos segue ajustada pela D30 |
| D18 | Priorizar menor custo recorrente possível, domínio próprio pago por um ano como presente do solicitante; não contratar serviços sem autorização | Diretriz aprovada |
| D19 | Supabase mantém-se como banco; aproveitar Auth, Storage, Edge Functions e Postgres transacional; evitar servidor dedicado. Free em desenvolvimento; produção Free condicionada à avaliação de riscos e gates | Banco definido; distribuição de backend e plano de produção a validar |
| D20 | Hospedagem comercial a definir: avaliar primeiro Cloudflare Free, Netlify Free alternativa, Vercel Pro se necessário. Vercel Hobby não admite uso comercial. Ver infraestrutura-e-custos.md | Proposta técnica, pendente de validação |
| D21 | Em cada entrega, atualizar todos os documentos afetados e reconciliar referências antigas; histórico preservado pelo Git, instruções vigentes não contraditórias | Diretriz aprovada |
| D22 | WhatsApp prioritário para orçamento e negociação; formulário registrado como alternativa opcional. Painel organiza solicitações e registra contatos manualmente; sem chat interno, checkout ou reserva automática | Aprovada (formulário alternativo preservado como proposta de implementação) |
| D23 | Referências visuais podem evoluir na implementação; atualizar documentação, registrar mudança e validar impacto sem sobrescrever originais silenciosamente | Aprovada |
| D24 | Definir hospedagem do frontend na etapa final, após implementação local e antes de publicar; manter portabilidade | Aprovada |
| D25 | Pranchas administrativas 22–35 aprovadas e versionadas, importação Figma não confirmada | Aprovada visualmente |
| D26 | Pranchas mobile 36–42 aprovadas em 28/11/2026 e versionadas. Design inicial 42/42 aprovado pelo solicitante; importação Figma 01–10 confirmada, demais não confirmadas. Referências evolutivas; validação comercial e testes reais pendentes | Aprovada visualmente |
| D27 | Implementação exclusivamente via branch e Pull Request por tarefa; Codex implementa/testa/documenta e abre PR, ChatGPT revisa, solicitante homologa e autoriza explicitamente, ChatGPT verifica e realiza merge. Correções no mesmo PR; não avançar com bloqueios. Modelo/esforço recomendados por tarefa para equilibrar custo e qualidade | Aprovada |
| D28 | C01-T01, 28/11/2026. Adotar Node 24 LTS, npm com lockfile único, App Router, TypeScript 6 estrito e Tailwind 4 via PostCSS. Usar o plugin oficial do Next diretamente no ESLint 10 e o executor nativo do Node para smoke HTTP. A rota temporária usa fontes do sistema e é marcada com `noindex`. | Implementada, revisada, homologada e integrada à main em 28/11/2026. [Versões, alternativas e justificativas](arquitetura/tecnica.md#fundação-local-c01-t01) |
| D29 | C02-T01, 28/11/2026. Centralizar tokens semânticos em CSS e expor utilitários pelo Tailwind v4. Incorporar Baloo 2 e Nunito Sans em WOFF2 latino local sob SIL OFL 1.1. Restringir a prévia ao modo de desenvolvimento. Aplicar #5F6972 ao texto desabilitado para obter 4,53:1 sobre #E7E7E7. | Revisada, homologada e integrada à main em 24/12/2026 pela [PR #2](https://github.com/bernardowillian/diversao-sem-fio-kids/pull/2). [Fundamentos do Design System](design/design-system.md#16-fundamentos-do-design-system-em-código) |
| D30 | 24/12/2026. O mantenedor confirmou possuir autorização da empresa e dos responsáveis pelas crianças para o uso e armazenamento pretendidos dos materiais. Ajusta a restrição de D17 somente para os materiais cobertos, no repositório privado. Dados pessoais desnecessários, credenciais, direitos de terceiros e exposição pública continuam restritos; as provas de autorização não são versionadas | Aprovada. O trecho “no repositório privado” foi superado pela D37; a confirmação de autorização permanece. [Inventário de materiais](../materiais/README.md) |
| D31 | 24/12/2026. Telas1 e Telas2 são referências visuais experimentais; textos e funcionalidades provisórios não são requisitos aprovados | Aprovada |
| D32 | 24/12/2026. O documento mestre v1.2 passa a histórico. As fontes temáticas indicadas no [portal](README.md) são canônicas | Aprovada. [Histórico](HISTORY.md) |
| D33 | 24/12/2026. O portfólio pode ter versão otimizada no Git, com o original preservado em armazenamento autorizado. A incorporação dos binários ocorre na ORG-01C | Aprovada; executada na ORG-01C |
| D34 | 24/12/2026. Os papéis de mantenedor, orientador, executor e revisor independem de ferramentas e modelos de IA. Substitui os nomes e a recomendação de modelos de D27; mantém branch e PR por tarefa, sem merge sem autorização explícita | Aprovada. [Manual](../AGENTS.md) |
| D35 | 24/12/2026. Desenvolvimento incremental, priorizando o frontend público. Não exclui requisitos futuros | Aprovada. [Direção atual](design/direcao-atual.md) |
| D36 | 24/12/2026. Nerko One 400 é a preferência do mantenedor para títulos na próxima revisão visual. A dupla com Nunito Sans é proposta a validar; D29 continua implementada | Preferência registrada; não implementada |
| D37 | **Repositório público.** 24/12/2026. O mantenedor decidiu definitivamente que o repositório Diversão Sem Fio Kids permanecerá público. Atualiza a visibilidade registrada na D17 e o contexto de armazenamento da D30. A confirmação de autorização da D30 permanece; na ORG-01C, verificar se cada material a incorporar está coberto pela autorização de divulgação pública, pois qualquer arquivo versionado pode ser acessado e copiado por terceiros. Continuam proibidos credenciais, segredos, dados privados de clientes, documentos comprobatórios de autorização e informações pessoais desnecessárias. Estar no repositório não autoriza o uso do ativo no site | Aprovada. [Inventário de materiais](../materiais/README.md) |
| D38 | 24/12/2026. Preferência do mantenedor: sessão nova para cada tarefa, revisão ou rodada de correções, quando tecnicamente viável, com contexto recuperado das fontes canônicas. Reutilizar uma sessão quando a continuidade imediata, o estado da execução ou o contexto já carregado trouxer vantagem concreta. Sessão não é branch: correções continuam na branch e na PR da entrega | Aprovada. [Manual](../AGENTS.md#sessões-e-contexto) e [protocolo](PROTOCOLO_CONTINUIDADE.md#sessões-e-contexto) |
| D39 | 24/12/2026. Na ORG-01C, o mantenedor confirmou que a autorização das fotos de crianças (D30) cobre a divulgação pública exigida pela D37, e que as ilustrações do material de design e as telas que as usam podem ser publicadas no repositório. Autoria e licenças não foram informadas; não aprova uso no site | Aprovada. [Inventário](../materiais/README.md) |
| D40 | 26/12/2026. Na DS-01 o mantenedor aprovou seis cores de identidade com funções semânticas preservadas, Nerko One 400 em lugar de Baloo 2 e Nunito Sans para leitura e interface. Três larguras por finalidade substituem o limite geral de 80rem. Atualiza D29 e confirma a preferência D36 | Fundamentos aprovados. [Especificação](design/design-system.md#16-fundamentos-do-design-system-em-código) sujeita à homologação da implementação |
| D41 | 26/12/2026. O mantenedor encerrou a preparação técnica local em Linux e dispensou a validação Windows da SEC-02D como condição de continuidade. Desenvolvimento controlado por tarefa, com riscos residuais documentados, sem aceitação irrestrita ou autorização de deploy | Aprovada na DS-01. [Condições e riscos](arquitetura/seguranca.md#sec-03) |
| D42 | 26/12/2026. Para a NAV-01 o mantenedor aprovou a direção "caderno de brincadeiras que ganhou vida": Navbar integrada ao cenário, em largura total, com borda inferior ondulada. Autorizou GSAP como ferramenta principal de animação, shadcn/ui para componentes funcionais, CSS e SVG para formas e Lucide para ícones. Substitui, quanto a animações, a indicação anterior de CSS/SVG primeiro e Motion, sem GSAP no MVP | Aprovada a direção; implementação da [Navbar](design/design-system.md#18-navbar-nav-01) sujeita à homologação |
| D43 | 26/12/2026. Antes de homologar a NAV-01, o mantenedor pediu: a borda tracejada como estradinha com um carrinho original animado pelo MotionPathPlugin (travessia de 12 a 16 s), nuvens em movimento, sublinhado de giz desenhado em 800 a 1200 ms e pausa acessível das animações contínuas | Refinamento autorizado; [Navbar](design/design-system.md#18-navbar-nav-01) sujeita a nova homologação |
| D44 | 26/12/2026. Na homologação da NAV-01 o mantenedor aprovou o carrinho, as nuvens e o sublinhado; pediu a retirada da estrela atrás do CTA e ícones de Instagram e WhatsApp antes dele (no celular, no menu lateral); confirmou o WhatsApp (34) 98830-0328 como destino dos links e do orçamento | Ajustes autorizados; [Navbar](design/design-system.md#18-navbar-nav-01) |

## Texto de D01–D10

Origem: Anexo B do documento mestre. Todas sujeitas à validação.

- D01: vitrine, não e-commerce.
- D02: mobile-first e WhatsApp com formulário opcional.
- D03: agenda indicativa e confirmação humana.
- D04: scrapbook com disciplina de grid.
- D05: logo preservado, ação coral escuro acessível.
- D06: conteúdo publicado só após aprovação; preço oculto default.
- D07: painel próprio mínimo, Next/Supabase; hospedagem comercial a validar conforme diretriz de menor custo (D18–D20).
- D08: sem feed automático, vídeo e mascote no MVP.
- D09: mídia de menores com política específica e retirada; sem analytics invasivo.
- D10: catálogo explícito, não cumulativo.

## Próximos registros

Acrescentar data, contexto, alternativas, decisão, responsável, consequência e evidência. Não modificar silenciosamente requisitos ou aprovações.
