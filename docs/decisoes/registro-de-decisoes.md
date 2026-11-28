# Registro de decisões

Data de referência: 28/11/2026. Histórico inicial. O documento mestre é versionado no Git; versão vigente v1.2. Este registro atualiza o processo e o estado, não aprova pendências comerciais.

| ID | Decisão | Estado |
|---|---|---|
| D01–D10 | Decisões propostas no Anexo B do documento mestre: vitrine sem checkout, mobile-first, agenda indicativa, scrapbook, coral escuro acessível, preço oculto, stack proposta, adiar feed/vídeo/mascote, mídia autorizada e catálogo não cumulativo | Referência de planejamento; validações comerciais e técnicas pendentes |
| D11 | Figma reduzido a registro visual e organização das telas; não aprofundar componentes, Auto Layout, variáveis avançadas ou protótipo totalmente interativo | Aprovada pelo solicitante |
| D12 | HTML/CSS conceituais independentes, importáveis pelo html.to.design; não são código de produção | Aprovada |
| D13 | Inventário inicial 42 pranchas: 10 iniciais, 11 complementares públicas, 14 admin, 7 mobile prioritárias | Aprovada como plano visual; não equivale a 42 rotas |
| D14 | GitHub será fonte principal de documentação compartilhada entre ChatGPT e Codex. HTMLs em docs/design/referencias-html, separados da aplicação. Fontes do projeto ChatGPT complementam o repositório | Aprovada |
| D15 | Pranchas 01–21 aprovadas visualmente; importação 01–10 confirmada; 11–21 não confirmadas | Aprovada visualmente pelo solicitante |
| D16 | Estrutura inicial na branch main de repositório vazio; diretórios de implementação apenas reservados; sem código ou infraestrutura | Decisão operacional para cumprir pedido de estruturação |
| D17 | Repositório era público na estruturação inicial. Tornou-se privado em 28/11/2026, conforme verificação; restrições a segredos, fotos identificáveis de menores, dados privados e evidências de autorização continuam | Atualizada |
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
| D28 | C01-T01, 28/11/2026. Adotar Node 24 LTS, npm com lockfile único, App Router, TypeScript 6 estrito e Tailwind 4 via PostCSS. Usar o plugin oficial do Next diretamente no ESLint 10 e o executor nativo do Node para smoke HTTP. A rota temporária usa fontes do sistema e é marcada com `noindex`. | Implementada, revisada, homologada e integrada à main em 28/11/2026. [Versões, alternativas e justificativas](../arquitetura/arquitetura-tecnica.md#fundação-local-c01-t01) |
| D29 | C02-T01, 28/11/2026. Centralizar tokens semânticos em CSS e expor utilitários pelo Tailwind v4. Incorporar Baloo 2 e Nunito Sans em WOFF2 latino local sob SIL OFL 1.1. Restringir a prévia ao modo de desenvolvimento. Aplicar #5F6972 ao texto desabilitado para obter 4,53:1 sobre #E7E7E7. | Implementada em branch, com revisão e homologação pendentes. [Fundamentos do Design System](../design/design-system.md#16-fundamentos-do-design-system-em-código) |

## Próximos registros
Acrescentar data, contexto, alternativas, decisão, responsável, consequência e evidência. Não modificar silenciosamente requisitos ou aprovações.
