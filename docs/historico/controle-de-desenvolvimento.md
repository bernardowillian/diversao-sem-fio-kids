> **Documento histórico, não vigente.** Evidências das entregas até a C02-T01, como registradas na época. As pendências de homologação da C02-T01 foram encerradas; ver o acompanhamento. [Índice do histórico](../HISTORY.md) · [Acompanhamento](../ACOMPANHAMENTO.md)

# Controle de desenvolvimento

Atualizado em 28/11/2026. Design inicial aprovado e versionado. Fundação local C01-T01 concluída, revisada, homologada e integrada à main.

| Entrega | Estado | Evidência |
|---|---|---|
| Documento mestre e briefing | Elaborados | docs/planejamento/documento-mestre.md e docs/design/prompt-design-original.md |
| Direção visual | Aprovada pelo solicitante | Pranchas 01–42 |
| Lote 01 | 10/10 aprovadas, importadas no Figma | Confirmação do solicitante na conversa |
| Lote 02 | 11/11 aprovadas, importação não confirmada | Confirmação do solicitante |
| Lote 03 | 14/14 aprovadas, importação não confirmada | HTMLs 22–35 versionados; aprovação na conversa |
| Lote 04 | 7/7 aprovadas, importação não confirmada | HTMLs 36–42 versionados; aprovação na conversa |
| Estrutura inicial | Criada nesta etapa | Repositório e arquivos versionados |
| Fundação local C01-T01 | Concluída e integrada à main | Rota temporária, lockfile, checagens e CI configurada |
| Fundamentos visuais C02-T01 | Implementados em branch | Prévia local e checagens registradas abaixo. Revisão técnica e homologação pendentes |
| Frontend de produto, backend, banco, integrações e deploy | Pendentes | Entregas de ciclos futuros |

Design: 42/42 produzidas, aprovadas e versionadas (100%). Figma: 10/42 confirmadas. Aceitação comercial pela proprietária ainda pendente, conforme [documento mestre](documento-mestre-v1.2.md) seção 24. Não confundir aprovação visual com liberação comercial ou testes funcionais.

## Histórico de planejamento e design

### Atualização de infraestrutura e documentação — 28/11/2026

Repositório privado confirmado. Diretriz de custo mínimo registrada; Supabase como banco e backend gerenciado quando adequado. Domínio de um ano será presente do solicitante. Hospedagem comercial pendente de teste; Vercel Hobby não é adequada ao uso comercial. Documentação afetada deve ser reconciliada em cada entrega; ver [infraestrutura e custos](../arquitetura/infraestrutura-e-custos.md) e decisões D18–D21. Nenhuma infraestrutura provisionada, nenhum teste funcional executado.

### Lote 03 e ajuste de produto

14 HTMLs originais aprovados e versionados; renderização e overflow conferidos na entrega visual anterior, importação não verificada. Diretriz vigente (D22): WhatsApp é o canal principal de contato, orçamento e negociação. CTAs de orçamento levam diretamente à conversa com mensagem contextualizada e editável, sem exigir cadastro, formulário ou gravação de lead; não enviar mensagens automaticamente. Formulário registrado permanece alternativa opcional para quem preferir retorno da equipe, com WhatsApp destacado antes e depois. O painel organiza leads de formulário e permite registro manual de contatos recebidos pelo WhatsApp, notas/status e conversão manual em evento; não é chat, CRM complexo, checkout nem negociação dentro do site. Clique no WhatsApp não prova envio ou contratação. Não incluir PII de crianças, telefone do responsável ou observações privadas em URLs/analytics. O número da empresa precisa ser validado. Disponibilidade é indicativa; confirmação humana. Hospedagem final do frontend adiada para etapa final; design é evolutivo. Nenhuma aplicação implementada.

### Lote 04 e fechamento do design inicial — 28/11/2026

Sete referências mobile aprovadas pelo solicitante; preservadas no GitHub. Renderização e verificação de overflow em 390/320 px registradas na entrega visual anterior; nenhuma importação Figma adicional confirmada, nenhum teste funcional executado. Referências são evolutivas e não equivalem a aprovação comercial ou aplicação funcional.

## C01-T01 — Fundação técnica e configuração local

Entrega de 28/11/2026 na branch `codex/c01-t01-fundacao`, atualizada até `5cd6091` por fast-forward. A reaplicação do trabalho local exigiu conciliar cinco documentos: registro de decisões, controle, handoff e os dois arquivos de prompts. D27 preserva o fluxo de Pull Requests e D28 registra a fundação técnica. Escopo e critérios F01–F06 no [prompt da tarefa](prompts/ciclo-01-fundacao.md). RNF01–04, RNF07–08 e RNF11–13 aplicados à base local, com cobertura parcial de AC17, AC19, AC20 e AC21. Nenhum RF, RB ou aceite funcional do MVP foi concluído.

| Verificação | Resultado observado |
|---|---|
| F01 · `npm ci` | Passou com Node.js 24.15.0 e npm 12.2.3 no Windows. 196 pacotes instalados e 203 auditados pelo npm, com 0 vulnerabilidades conhecidas reportadas na execução. O lockfile tem integridade e origem do registro oficial nos 249 tarballs |
| F02 · `npm run lint`, `npm run typecheck`, `npm run build` | Passaram. ESLint sem avisos, tipos gerados e checados em modo estrito, build webpack pré-renderizou `/` |
| F02 · `npm start`, `npm run test` e smoke HTTP | Dois testes passaram contra o build local. `/` e `/favicon.ico` responderam HTTP 200. O smoke validou título, idioma, semântica, aviso temporário, diretiva de indexação, tipo e assinatura do ícone. Na entrega inicial, o servidor de desenvolvimento também respondeu HTTP 200 |
| F02 · Chrome headless 158.0.8127.88 | Build revalidado em 320, 390, 768, 1024 e 1440 px sem rolagem horizontal nem erros de console. O favicon local corrigiu o HTTP 404 da entrega inicial. Na validação inicial também foram verificados os estilos Tailwind, a ausência de animação e o anel de foco de 3 px com offset de 2 px por emulação |
| F03 · CI | Workflow de instalação, lint, tipos, build e smoke HTTP preparado com acesso de leitura e sem deploy. A sintaxe do bloco Bash foi verificada com `bash -n`. Consulte as checagens na [aba Actions](https://github.com/bernardowillian/diversao-sem-fio-kids/actions?query=branch%3Acodex%2Fc01-t01-fundacao) |
| F04 · Escopo e diff | 42 HTMLs do design preservados. Revisados arquivos alterados, novos e ignorados, sem credenciais, dados pessoais adicionados ou configuração de serviço. `.next/`, `node_modules/`, `next-env.d.ts` e cache de tipos ficam fora do diff |
| F05 · Documentação | Setup, testes, versões, decisões D27 e D28, inventário, roadmap e critérios reconciliados. Links locais e âncoras dos documentos alterados verificados |
| F06 · Publicação e Pull Request | O [Pull Request da branch](https://github.com/bernardowillian/diversao-sem-fio-kids/pulls?q=is%3Apr+head%3Acodex%2Fc01-t01-fundacao) registra a publicação, os resultados e os passos de homologação. Revisão técnica, homologação e merge concluídos conforme D27 |

Arquivos de código e configuração: `src/app/{layout.tsx,page.tsx,globals.css,favicon.ico}`, `tests/fundacao.test.mjs`, `package.json`, `package-lock.json`, `.node-version`, `.editorconfig`, `.gitignore`, `.env.example`, `eslint.config.mjs`, `next.config.mjs`, `postcss.config.mjs`, `tsconfig.json` e `.github/workflows/ci.yml`. Documentação revisada: README principal, de `src/` e de `tests/`, arquitetura técnica, infraestrutura e custos, decisões, controle, critérios, roadmap, handoff, inventário, documento mestre, requisitos e registro de prompts.

Durante a validação, o Turbopack falhou ao conectar ao processo de PostCSS no Windows. Houve também uma tentativa encapsulada de webpack que saiu com erro genérico de compilação. A execução final de `npm run build` passou com webpack e acesso fora do sandbox. O smoke HTTP recebeu `EACCES` no sandbox para 127.0.0.1 e passou fora dele. O uso de Chrome headless cobre somente a página temporária. Instagram em aparelho real, auditoria completa WCAG e validação do MVP ficam para as telas e fluxos correspondentes.

Revalidação do complemento: após encerrar o servidor de desenvolvimento que mantinha um binário em uso (`EPERM`), `npm ci`, lint, tipos, build, `npm run test`, smoke HTTP e `git diff --check` passaram. Naquela etapa, revisão técnica, homologação e autorização de merge estavam pendentes; concluídas conforme registro abaixo. Consulte o [setup local](../../README.md#execução-local) para reproduzir os testes e a [arquitetura técnica](../arquitetura/tecnica.md#fundação-local-c01-t01) para versões e alternativas. A próxima tarefa depende de autorização explícita.

## Fechamento C01-T01 — 28/11/2026

- [PR #1](https://github.com/bernardowillian/diversao-sem-fio-kids/pull/1) revisado sem bloqueios ([parecer](https://github.com/bernardowillian/diversao-sem-fio-kids/pull/1#pullrequestreview-6100554189)); commit revisado 70722eccd94b293fadd885e9334c8e1eee57d5b1. Confirmados código, lockfile, hashes dos 42 HTMLs e logs CI; testes de navegador reportados pelo Codex, não reexecutados pelo ChatGPT.
- [CI do PR](https://github.com/bernardowillian/diversao-sem-fio-kids/actions/runs/46201762121) aprovada no Ubuntu, 2 testes HTTP aprovados, 0 falhas.
- Solicitante homologou os seis itens do checklist local e autorizou explicitamente o merge. GitHub confirmou integração em main no commit `ce88f96db4997f254c9aad492fb1429681785984`, via merge commit.
- F01–F06 aceitos no escopo da fundação. Sem deploy ou provisionamento. Critérios do MVP, auditoria WCAG e segurança de produção continuam pendentes. Avaliar pinning de Actions por SHA e cache no hardening.
- A [C02-T01 — Fundamentos visuais do Design System](prompts/c02-t01-design-foundations.md) foi preparada após o encerramento da C01-T01. CI de encerramento C01 na main [aprovada](https://github.com/bernardowillian/diversao-sem-fio-kids/actions/runs/46202401459).

## C02-T01 — Fundamentos visuais do Design System

Entrega de 28/11/2026 na branch `codex/c02-t01-design-foundations`, a partir de `9a920a9`. A tarefa aplica RNF01–04, RNF06 e RNF11, com cobertura parcial de AC17 e AC18. Os aceites de RF, RB e do MVP seguem pendentes. [Prompt e critérios DS01–DS06](prompts/c02-t01-design-foundations.md) · [Pull Request da branch](https://github.com/bernardowillian/diversao-sem-fio-kids/pulls?q=is%3Apr+head%3Acodex%2Fc02-t01-design-foundations).

| Critério | Evidência local |
|---|---|
| DS01 · Tokens | Paleta semântica, cores de estado e tokens de forma em `globals.css` com Tailwind v4. Verde compartilhado por tokens distintos de WhatsApp e sucesso |
| DS02 · Fundamentos | Títulos fluidos, layout, sombras e durações CSS. Baloo 2 e Nunito Sans em dois arquivos WOFF2 latinos locais (64.264 bytes), com SIL OFL 1.1 e atribuições |
| DS03 · Prévia | HTTP 200 em dev, `noindex, nofollow` e HTTP 404 em produção. Raiz e favicon da fundação preservados e verificados por HTTP |
| DS04 · Qualidade | Lint, tipos e build webpack passaram. Quatro testes passaram em dev e quatro em produção. O teste de contraste verifica 52 pares. A execução remota é registrada nas checagens do PR |
| DS05 · Preservação | 42 HTMLs preservados. `package-lock.json` e stack preservados. Documentação e decisão D29 atualizadas |
| DS06 · Pull Request | Revisão técnica, homologação e integração seguem o fluxo D27 |

Arquivos de implementação: `src/app/globals.css`, `src/app/design-system/`, `src/app/fonts/`. Testes e CI: `tests/design-system.test.mjs`, `package.json` e `.github/workflows/ci.yml`. Documentação revisada: README principal e de testes, AGENTS, Design System, animações, handoff, documento mestre, requisitos, critérios, roadmap, controle, decisões e registro de prompts.

Chrome 158.0.8127.88 no Windows, em modo headless com DevTools Protocol. Janelas de 320, 390, 768, 1024 e 1440 px sem overflow horizontal. As larguras úteis e de conteúdo em cada teste coincidiram (305, 375, 753, 1009 e 1425 px). O zoom de página de 200% foi aplicado nas configurações do Chrome em uma janela de 1280 px, com reflow para viewport de 632 px e largura útil e de conteúdo iguais a 624 px. Tab percorreu as oito superfícies, todas com anel de 3 px e offset de 2 px. Enter e Espaço acionaram a abertura e o fechamento. Hover usou 120 ms e a preferência reduzida resultou em 0 ms. Duas fontes locais carregadas, nenhuma requisição externa na prévia e nenhum erro relevante no console.

Contraste calculado pela luminância relativa WCAG. O par desabilitado da referência mediu 4,46:1 e passou a 4,53:1 com #5F6972. Foco sobre superfícies claras entre 5,09:1 e 6,57:1. Ações com texto branco entre 5,97:1 e 7,10:1. [Tabela de cores e razões](../design/design-system.md#161-paleta--tokens).

Reprodução local com `npm ci`, `npm run lint`, `npm run typecheck`, `npm run dev` e [prévia](http://127.0.0.1:3000/design-system). A instalação limpa com npm 12.2.3 passou em cópia isolada após `EPERM` por binário do servidor anterior em uso no Windows. Para a checagem de produção, encerre dev, rode `npm run build`, `npm start` e `npm test` em outro terminal. [Modo dev e portas alternativas](../../tests/README.md).

Pendentes: revisão técnica, homologação pelo proprietário e merge autorizado. Auditoria abrangente de WCAG, navegador interno do Instagram em dispositivo real e orçamento de transferência da home dependem das telas de produto. C02-T02 e C02-T03 seguem reservadas.

## Modelo para registrar cada entrega
- Data / escopo / RF-RNF-RB-AC relacionados:
- Arquivos / commit ou PR:
- Resultado e evidências:
- Testes realmente executados:
- Pendências, riscos, próxima ação:

Fluxo D27: Codex cria PR, ChatGPT revisa, solicitante homologa e autoriza merge, ChatGPT verifica e integra. Nenhuma etapa deve ser registrada como homologada antes da confirmação real.
