> **Documento histórico, não vigente.** Tarefa C02-T01 concluída; não executar novamente. [Índice do histórico](../../HISTORY.md) · [Acompanhamento](../../ACOMPANHAMENTO.md)

> Status: preparado; execução, revisão, homologação e merge pendentes. Modelo recomendado GPT-6.2 Sol — Médio. Instruções de execução abaixo.

# C02-T01 — Fundamentos visuais do Design System

## Objetivo e contexto

Implemente exclusivamente C02-T01 no repositório https://github.com/bernardowillian/diversao-sem-fio-kids. A C01-T01 está homologada e integrada à main. Utilize Next.js App Router, React, TypeScript strict, Tailwind CSS v4 e npm já configurados, mantendo webpack. Trabalhe em pt-BR. A vitrine de recreação infantil tem WhatsApp como canal comercial prioritário, com formulário alternativo. Não implemente funcionalidades de negócio nesta tarefa.

## 1. Inspeção e referências

Inspecione git status, branch, histórico, scripts, src/app, testes e CI. Preserve alterações locais; sincronize a main com segurança e crie ou reutilize a branch codex/c02-t01-design-foundations. Apresente plano breve. Leia AGENTS.md e as referências obrigatórias nele indicadas; priorize docs/design/design-system.md (seções 15–16.3), docs/design/animacoes.md, docs/design/handoff-desenvolvimento.md, docs/decisoes/registro-de-decisoes.md, docs/desenvolvimento/controle-de-desenvolvimento.md e docs/desenvolvimento/criterios-de-aceitacao.md. Consulte seletivamente as pranchas 01, 02, 06 e 37 em docs/design/referencias-html para comparar identidade pública, administrativa e WhatsApp. Não leia as 42 pranchas indiscriminadamente. Decisões vigentes prevalecem; preserve todas as referências originais byte a byte.

## 2. Tokens e estilos fundamentais

Centralize tokens CSS semânticos e integre ao Tailwind v4 com @theme/@theme inline conforme apropriado; uma única fonte de valores, sem duplicar hexadecimais por componente. Reutilize ou migre os três tokens existentes em globals.css sem quebrar a página temporária.

Paleta obrigatória de referência:
- brand.coral #FD5757; action.primary #B82F40; action.hover #A72F43; action.whatsapp #21634D (papel semântico distinto do status de sucesso).
- surface.canvas #FFFDF8; white #FFFFFF; sky #C6EBFE; mint #DDF4E7; sun #FFF0CA; lilac #E9DEF7; rose #FFE0E5; peach #FCE1D9.
- ink.default #24343D; ink.muted #53616D; border.control #78858C; border.subtle #E3DDD4; focus #4259A4.
- success #21634D sobre #DDF4E7; warning #805410 sobre #FFF0CA; danger #963344 sobre #FFE0E5; unknown #53616D sobre #F0F3F4; disabled #606A73 sobre #E7E7E7.

Implemente tokens de espaçamento 4/8/12/16/20/24/32/40/48/64/80/96 px, raios 8/12/16/24/32 px e pill para chips, sombras leves 0 4px 16px rgba(36,52,61,.08) e 0 8px 24px rgba(36,52,61,.12), foco 3px + offset 2px. Padronize containers (1200–1280px máx.), margens responsivas (16–20 mobile, 32 tablet, 48–80 desktop), breakpoints sugeridos 640/768/1024/1280px e escala de seções conforme design-system.md. Use rem/clamp quando adequado, sem posicionamento absoluto das pranchas nem ocultar overflow como solução. Crie somente utilitários e estilos fundamentais efetivamente usados. Não construa componentes definitivos nesta tarefa.

## 3. Tipografia e movimento

Títulos Baloo 2 (600/700), corpo Nunito Sans (400/600/700), conforme design-system.md. Verifique licença e procedência em fonte oficial; se possível, incorpore WOFF2 locais com atribuição/licença preservadas, subset latino que inclua português, pesos mínimos, fallback e font-display adequado. Não dependa de downloads remotos durante build ou navegação. Se não for possível obter arquivos licenciados, use fallback local documentado, sem inventar licença ou bloquear instalação.

Escala de referência desktop/mobile: display 56–64/36–40px; H1 44–48/32–36; H2 36/28; H3 24/22; corpo destaque 18; corpo 16; UI 14; auxiliar 12–14 (14 preferencial no mobile). Entrelinhas e pesos conforme documento. Use unidades relativas e escala fluida, respeitando zoom. Campos no mobile terão mínimo 16px nas tarefas de componentes. Não recrie logo por tipografia.

Tokens de movimento: instant 0ms, fast 120ms, base 180ms, medium 240ms, reveal 350ms, decorative 700–900ms; easing-out cubic-bezier(.2,.75,.25,1), easing-in-out cubic-bezier(.4,0,.2,1). Respeite prefers-reduced-motion com estados instantâneos onde aplicável. Sem animações decorativas reais nesta tarefa, nem bibliotecas de motion.

## 4. Prévia local para homologação

Crie uma rota isolada /design-system, identificada como prévia de desenvolvimento, com acesso apenas em modo desenvolvimento (produção deve retornar 404). Preserve o noindex e a página raiz temporária e seus testes. A prévia exibirá amostras rotuladas de paleta, pares semânticos, tipografia, espaçamentos, raios, sombras e foco, com uma pequena demonstração nativa de hover/foco e movimento reduzido. Não use dados reais, fotos ou logo inventado. Layout fluido, com aparência clara, organizada e consistente com as referências. Não transformar esta rota em página de produto nem adicionar navegação definitiva. Documente como acessar a prévia via npm run dev; teste o bloqueio da rota no build de produção.

## 5. Acessibilidade e qualidade

Considere RNF01–04, RNF06, RNF11 e cobertura parcial de AC17/AC18. Calcule contraste WCAG dos pares textuais e controles reais (4,5:1 texto normal, 3:1 texto grande e componentes aplicáveis); não use branco pequeno sobre coral original. Verifique foco sobre fundos relevantes, teclado, zoom 200%, reflow e reduced motion. Não depender apenas de cor para estados. Se houver discrepância entre ratios documentados e cálculo, registre e corrija o valor/documentação; preserve identidade, ajuste somente o necessário e justifique.

Execute npm ci (se necessário para instalação limpa), npm run lint, npm run typecheck, npm run build, npm start e npm test com servidor ativo conforme README. Preserve os dois smoke tests da fundação, acrescente verificações automatizadas proporcionais (incluindo bloqueio de /design-system em produção e contraste dos pares fundamentais) e integre ao script test/CI existente. Sem adicionar framework de testes pesado. Teste a prévia em navegador em modo dev a 320, 390, 768, 1024 e 1440px, zoom 200%, teclado, modo reduced motion e ausência de overflow/erros. Registre resultados reais, pendências e comandos reproduzíveis; não declarar WCAG integral ou testes que não executou.

## 6. Limites

Não implementar Button/Card/Input reutilizáveis definitivos, headers, footers, drawers, shells, páginas públicas, painel, Supabase, autenticação, agenda, catálogo, WhatsApp real, formulário, API, banco ou deploy. Não atualizar stack homologada sem necessidade e justificativa; não contratar serviços, provisionar infraestrutura, adicionar dependências desnecessárias ou expor segredos. C02-T02 e C02-T03 ficam para tarefas futuras.

## 7. Documentação e critérios de aceite

Atualize docs/design/design-system.md (corrigir 21 para 42 pranchas aprovadas e título obsoleto de validação Figma; registrar tokens efetivamente implementados, fontes/licenças, uso Tailwind, preview e pendências), README (acesso à prévia), docs/desenvolvimento/controle-de-desenvolvimento.md, docs/desenvolvimento/roadmap.md, docs/prompts/prompts-codex.md e docs/decisoes/registro-de-decisoes.md se houver nova decisão. Atualize demais referências afetadas, sem alterar regras comerciais. Não marcar homologação ou merge antes da confirmação.

- DS01: tokens semânticos centralizados, coerentes com a paleta e integrados ao Tailwind, sem valores duplicados desnecessários.
- DS02: tipografia, escala, layout, sombras e movimento definidos; fontes locais licenciadas ou fallback documentado.
- DS03: prévia local acessível e responsiva nas larguras indicadas, zoom 200%, teclado e reduced motion; produção 404; raiz e favicon preservados.
- DS04: contraste dos pares fundamentais validado, testes e CI aprovados; nenhum teste inventado.
- DS05: 42 HTMLs intactos, documentação vigente consistente, ausência de dados privados, dependências desnecessárias e funcionalidades fora do escopo.
- DS06: branch publicada e PR aberto para main, com evidências, instruções de homologação e sem merge.

## 8. Pull Request e relatório final

Siga D27. Commits na branch codex/c02-t01-design-foundations, push e abertura de PR para main com título "C02-T01 — Fundamentos visuais do Design System". Não push direto para main, force push, merge, auto-merge ou deploy. Confira CI do PR e corrija falhas pertinentes na mesma branch. Se bloqueado por permissões, informe erro e passos manuais sem pedir segredos.

Entregue relatório objetivo: resumo, arquivos alterados, tokens e fontes efetivos, decisões e justificativas, testes e resultados DS01–DS06, evidências de navegador e contraste, comandos para homologação, limitações, branch, SHA, link do PR e CI. A revisão técnica será feita pelo ChatGPT e a homologação pelo solicitante; somente ChatGPT fará o merge após autorização expressa. Não avance para C02-T02.
