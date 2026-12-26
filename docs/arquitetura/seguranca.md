# Segurança, privacidade e riscos

Fonte canônica de riscos, privacidade e controles. **Planejado**, salvo indicação. O repositório é público ([D37](../DECISOES.md)). Não versionar credenciais, segredos, dados de clientes, documentos de autorização, informações pessoais desnecessárias ou backups. Fotos de menores: somente os materiais cobertos pela [D30](../DECISOES.md) e, para versionar, pela autorização de divulgação pública (D37), conforme o [inventário de materiais](../../materiais/README.md). O texto de privacidade exige revisão antes de publicação.

## 23. Riscos, segurança, privacidade e mitigação

| Risco | Impacto / probabilidade inicial | Mitigação | Dono |
|---|---|---|---|
| Uso indevido de foto de menor | Muito alto / média | Registro de autorização específica, revisão pré-publicação, metadados removidos, retirada/cache e canal de direitos; preferir fotos não identificáveis | PO + DEV |
| Exposição de agenda/endereço de festa | Muito alto / média | Projeção agregada, dados privados, RLS/grants, testes diretos de API e storage | DEV |
| Dupla reserva | Alto / média | Recursos/buffers, transação de conflito e confirmação humana; teste concorrente | DEV + PO |
| Agenda desatualizada | Alto / alta | Rotina operacional, timestamp, estado desconhecido, lembrete interno, fallback consulta | PO |
| Preço/atividade incorretos | Alto / média | Aprovação inicial, matriz literal, preço oculto default, snapshot e histórico | PO |
| Acidente ou promessa de segurança aquática | Muito alto / média | Validar regras, responsáveis, supervisão, equipamentos, idade e condições; não vender segurança garantida | PO |
| Alergias/materiais/comida | Alto / média | Confirmar produtos e políticas, contato privado específico, sem coletar saúde no formulário público; orientação operacional | PO |
| Invasão admin ou spam | Alto / média | MFA, sessão, autorização em servidor, RLS, rate limit, validação, CAPTCHA adaptativo, alertas | DEV |
| Fotos externas sem licença | Alto / média | Inventário de origem, licenças e autorização; não confundir referência e portfólio real | PO/UX |
| Animação e mídia pesadas | Médio / alta | Orçamento de peso, SVG leve, sem autoplay, reduced motion, medir em celular real | UX/DEV |
| Dependência do Instagram/WhatsApp | Médio / média | Formulário próprio, copiar contato, link oficial, galeria manual | PO/DEV |
| Custos inesperados | Médio / média | Limites de upload/uso, alertas, separar produção/dev, revisar vídeo | DEV/PO |
| Administração difícil | Alto / média | Testes com proprietária, rascunho, linguagem simples, treinamento | UX/PO |
| Perda de dados | Alto / baixa-média | Backups banco e arquivos, restauração testada, contas da empresa | DEV |

### Privacidade e LGPD — critérios para projeto, não parecer jurídico

LGPD (Lei 13.709/2018, especialmente art. 14) exige observar o melhor interesse de crianças e adolescentes. O Enunciado CD/ANPD nº 1/2023 esclarece que bases dos arts. 7º/11 podem ser utilizadas quando o melhor interesse prevalece no caso concreto; não afirmar que consentimento é a única hipótese legal em qualquer tratamento. Para exposição promocional de imagens identificáveis, adotar como política recomendada autorização específica, verificável e informada do responsável legal adequado e avaliação do melhor interesse e direitos de imagem; validar documento com assessoria jurídica. Avaliar também eventual incidência da Lei 15.211/2025 (ECA Digital) conforme público e acesso provável por menores. Não tratar este site como plataforma para crianças; não cadastrar crianças, não incentivar coleta de fotos por público infantil e não perfilar menores.

Mapear controlador, operadores, finalidades, base legal, compartilhamento (hospedagem, storage, e-mail e WhatsApp), transferências internacionais quando aplicáveis, contato para direitos, período de guarda e medidas de segurança. Formulário só para adultos e mínimo necessário. Propor retenção inicial de leads não convertidos por 6–12 meses [H], eventos conforme necessidade contratual/fiscal e evidências de autorização pelo prazo juridicamente adequado; definir com proprietária/jurídico, não tornar prazo hipótese em política publicada. Separar mídias e dados privados, oferecer canal de retirada, registrar decisão e expurgar caches/derivados. Não usar checkbox de marketing pré-marcado. Cookies não essenciais e analytics de terceiros dependem de análise de base legal, consentimento quando necessário e controles adequados. Sem publicidade comportamental infantil ou pixels de retargeting no MVP. Avisos claros para navegação ao WhatsApp/Instagram. Direito de remoção operacionalmente testado; cópias fora do controle do site não podem ser garantidas. Definir plano de incidente e avaliação de comunicação à ANPD/titulares conforme legislação aplicável.

As perguntas a validar com a proprietária (seção 24) estão em [visão e escopo](../produto/visao-e-escopo.md#24-questões-a-validar-com-a-proprietária).


No plano gratuito do Supabase, backups automáticos não estão incluídos. Validar cópias externas criptografadas do banco e mídia e restauração antes do lançamento; ver [infraestrutura e custos](infraestrutura-e-custos.md). Não reduzir MFA/RLS/autorização para economizar.

## SEC-01

Investigação de 24/12/2026 sobre a [base `89af9a4f7013c8a9fd7bb6e4b1307a407824fde0`](https://github.com/bernardowillian/diversao-sem-fio-kids/commit/89af9a4f7013c8a9fd7bb6e4b1307a407824fde0). Recomenda-se corrigir as duas resoluções transitivas antes de expandir o frontend. A decisão cabe ao mantenedor.

### Reprodução e alcance do npm

Em Linux, `node --version` retornou `v24.22.3` e `npm --version`, `12.2.3` (binário já disponível no cache local). A [CI](../../.github/workflows/ci.yml) usa Node 24.15.0. Para repetir, use a base indicada e o mesmo npm. O catálogo de alertas pode mudar.

| Comando | Saída observada |
|---|---|
| `npm ci` | Código 0, 197 pacotes adicionados. SHA-256 de `package.json` e `package-lock.json` idênticos antes e depois |
| `npm audit` e `npm audit --json` | Código 1 em ambos pelos dois alertas abaixo, sem erro de registro. Ambos com `fixAvailable: true` |
| `npm audit --omit=dev --json` | Código 0, zero alertas |
| `npm ls cross-spawn minimatch --all`, `npm explain cross-spawn` e `npm explain minimatch` | Código 0 nos três. Uma instalação de cada pacote, ambas `dev` |

Cadeias do [lockfile](../../package-lock.json), com as faixas pedidas pelos consumidores imediatos. Os plugins que usam ESLint como *peer* compartilham a mesma instalação.

- `eslint@10.16.0` → `cross-spawn@7.1.0` (`^7.0.6`).
- `eslint@10.16.0` → `minimatch@11.0.9` (`^11.0.5`), também via `@eslint/config-array@0.23.7` (`^11.0.5`).
- `typescript-eslint@8.74.0` → `@typescript-eslint/typescript-estree@8.74.0` → o mesmo `minimatch@11.0.9` (`^11.0.1`).

### Alertas reproduzidos

| Pacote e severidade | GitHub e mantenedores | Faixas afetadas | Primeiras correções |
|---|---|---|---|
| `cross-spawn` alta (8,1) | [GHSA-w3gc-668g-rf8f](https://github.com/advisories/GHSA-w3gc-668g-rf8f) · [CVE-2026-137197](https://github.com/moxystudio/node-cross-spawn/security/advisories/GHSA-w3gc-668g-rf8f) | <6.0.8 ou ≥7.0.0 e <7.1.1 | 6.0.8 e [7.1.1](https://registry.npmjs.org/cross-spawn/7.1.1) |
| `minimatch` baixa (3,7) | [GHSA-3924-r96c-gp9w](https://github.com/advisories/GHSA-3924-r96c-gp9w) · [CVE-2026-141514](https://github.com/isaacs/minimatch/security/advisories/GHSA-3924-r96c-gp9w) | 11.0.6 a 11.0.9 inclusive | [11.0.10](https://registry.npmjs.org/minimatch/11.0.10) |

**Injeção de comandos.** No Windows, um comando ambíguo ou uma divergência de `PATHEXT` pode ocultar a execução de um arquivo em lote pelo `cmd.exe`. Com argumentos não confiáveis, o escape insuficiente permite executar comandos com os privilégios do processo. Priorizar 7.1.1 para a cópia do ESLint.

**Integridade do cache.** Se opções externas com chave própria `__proto__` chegarem à função `minimatch()`, o cache compartilhado pode reutilizar um comparador alterado em chamadas posteriores com o mesmo padrão e chave no mesmo processo. Isso pode mudar a seleção de arquivos até a expulsão da entrada. Não há alteração global de `Object.prototype`. Corrigir com 11.0.10 na mesma tarefa.

### Exposição atual

| Ambiente | `cross-spawn` | `minimatch` |
|---|---|---|
| Desenvolvimento | Em `eslint/lib/cli.js` e `shared/runtime-info.js`, há chamadas para inspeção de configuração e diagnóstico de ambiente. O [lint](../../package.json) não usa essas opções. Resta risco em execuções manuais no Windows | ESLint e config-array instanciam `Minimatch` com opções internas. O caminho de `allowDefaultProject` do typescript-estree não está habilitado na [configuração](../../eslint.config.mjs) |
| CI | Runner Ubuntu sem a condição de Windows | PRs controlam nomes de arquivos, o que por si só não controla o objeto de opções. Alterações de scripts e configuração em PRs exigem revisão, pois já podem executar código |
| Build | `next build --webpack` não chama o script de lint. Há uma cópia independente no Next.js, descrita abaixo | Não foi identificado uso da instalação do lint para processar opções externas no build |
| Produção | Nenhuma chamada da aplicação encaminha dados HTTP a comandos | Nenhum fluxo identificado de opções de visitantes para filtros de arquivos |

Análise estática de `src/`, testes, scripts, workflow e consumidores instalados. Não houve exploração, execução Windows, rastreamento dinâmico do build ou auditoria exaustiva dos artefatos. A auditoria sem desenvolvimento não cobre ferramentas usadas antes da entrega nem identifica necessariamente bibliotecas incorporadas.

### Achado separado no Next.js

`next@16.4.6` inclui `dist/compiled/cross-spawn/index.js`. Seu SHA-256 (`d491d28d390ba0da47cdf9b376f4adf1f1e1bec32ca2c201cbc2bfd6ea3119ce`) coincide com o [arquivo da tag](https://github.com/vercel/next.js/blob/v16.4.6/packages/next/src/compiled/cross-spawn/index.js). O [manifesto upstream](https://github.com/vercel/next.js/blob/v16.4.6/packages/next/package.json) fixa 7.0.3. A cópia compilada não declara versão, portanto essa atribuição é indicativa. Ela não é uma segunda resolução do npm.

Além da CVE-2026-137197, essa versão está nas faixas de dois outros avisos. A aplicabilidade à cópia deve ser validada separadamente.

- [GHSA-ghv9-86vm-4v8m, CVE-2026-137199](https://github.com/advisories/GHSA-ghv9-86vm-4v8m), crítica. Argumentos externos ao executar arquivos em lote no Windows podem permitir injeção. Afeta versões <6.0.7 e de 7.0.0 até antes de 7.1.0, corrigidas em 6.0.7 e 7.1.0.
- [GHSA-3xgq-45jj-v275, CVE-2024-21538](https://github.com/advisories/GHSA-3xgq-45jj-v275), alta. Argumento especialmente longo pode consumir CPU na expressão regular de escape. Afeta versões <6.0.6 e de 7.0.0 até antes de 7.0.5, corrigidas em 6.0.6 e 7.0.5.

Na CLI do Next.js, `lib/typescript/runTypeScriptCli.js` usa `process.execPath` e `lib/helpers/install.js` usa o gerenciador de pacotes. Não se identificou entrada HTTP ou argumento externo arbitrário nesses caminhos. A execução de ferramentas no Windows merece revisão prioritária. Verificar com o upstream uma distribuição corrigida para os três avisos e validar build e CLI no Windows antes de propor atualização do Next.js. Alterar o lockfile da transitiva do ESLint ou usar `overrides` não substitui esse arquivo.

### Alternativas para as duas transitivas

| Opção | Compatibilidade, risco e verificação |
|---|---|
| Atualizar apenas o lockfile (preferida) | `npm view` confirmou que 7.1.1 e 11.0.10 aceitam Node 24 e mantêm as faixas das próprias dependências. Ambas cabem nas faixas acima. Conferir o diff para evitar mudanças adicionais, testar comandos no Windows (comandos compostos podem falhar) e comparar arquivos selecionados pelo lint |
| Atualizar dependências diretas | Se as faixas passarem a bloquear a solução, avaliar ESLint e typescript-eslint conforme o consumidor. Rever peers, regras, suporte a TypeScript e resultado do lint |
| Forçar versões com `overrides` | Somente diante de bloqueio comprovado. Altera o manifesto e pode mascarar incompatibilidades. Testar todos os consumidores e definir quando retirar |
| Remover ou trocar ferramentas | Sem necessidade demonstrada. Afeta cobertura de lint e integração com Next.js e TypeScript. Exigiria demonstrar paridade das regras e da CI |
| Adiar com aprovação | Até corrigir, restringir comandos a programas individuais com argumentos confiáveis, preservar `PATHEXT` e usar opções internas de glob. Revisar entradas em cada mudança e repetir auditoria antes de retomar o frontend. O código vulnerável permanece instalado |

Na futura correção, repetir o diagnóstico, verificar integridades, origens e versões efetivamente resolvidas, executar lint, tipos, build e [testes](../../tests/README.md) e conferir a CI. As versões mínimas são candidatas, sem instalação ou validação de regressão nesta tarefa.

## SEC-02A

Em 24/12/2026, na base `b264074eeb17b534c044c97d4b07060fabb527e8`, o diagnóstico reproduziu os dois [alertas da SEC-01](#alertas-reproduzidos), sem novos alertas. Ambiente local Ubuntu 26.04.1 LTS x86_64, Node.js 24.22.3 e npm 12.2.3.

| Transitiva de desenvolvimento | Base | Após instalação limpa | Alerta ausente após a correção |
|---|---|---|---|
| `cross-spawn` | 7.1.0 | 7.1.1 | [GHSA-w3gc-668g-rf8f](https://github.com/advisories/GHSA-w3gc-668g-rf8f), alta |
| `minimatch` | 11.0.9 | 11.0.10 | [GHSA-3924-r96c-gp9w](https://github.com/advisories/GHSA-3924-r96c-gp9w), baixa |

### Procedimento e conferência

Para reproduzir a atualização a partir da base, use os cortes UTC abaixo. Cada data fica entre a publicação da primeira versão corrigida e a da versão seguinte, conforme `npm view <pacote> time --json`. Os dois comandos retornaram 0.

```sh
npm update cross-spawn --package-lock-only --ignore-scripts --before=2026-11-29T00:00:00Z
npm update minimatch --package-lock-only --ignore-scripts --before=2026-12-01T00:00:00Z
```

O [lockfile](../../package-lock.json) mudou apenas em `version`, `resolved` e `integrity` das duas entradas. Cada versão exige sua própria URL e seu próprio hash. O SHA-256 de `package.json` permaneceu idêntico. As versões atendem às faixas dos consumidores da [SEC-01](#reprodução-e-alcance-do-npm), aceitam Node 24 e mantêm as próprias dependências.

Conferimos via `npm view` os metadados de [cross-spawn](https://registry.npmjs.org/cross-spawn/7.1.1) e [minimatch](https://registry.npmjs.org/minimatch/11.0.10). As URLs do registro e os SHA-512 recalculados dos dois arquivos baixados coincidiram com o lockfile. Após a instalação, `npm audit signatures` retornou 0 com 203 assinaturas de registro verificadas e 91 pacotes com atestados verificados. O registro informou atestado de procedência para `minimatch`, sem indicação equivalente para `cross-spawn`.

| Verificação | Base | SEC-02A |
|---|---|---|
| `npm ci` | 0, 197 pacotes adicionados | 0, 197 pacotes adicionados |
| `npm audit` e `npm audit --json` | 1 em ambos, dois alertas | 0 em ambos, zero alertas |
| `npm audit --omit=dev --json` | 0, zero alertas | 0, zero alertas |
| `npm ls cross-spawn minimatch --all`, `npm explain cross-spawn` e `npm explain minimatch` | 0 nos três | 0 nos três, mesmas cadeias ao descontar as duas versões |
| `npm run lint -- --format json --output-file <arquivo>` | 0, nove arquivos | 0, mesmos nove caminhos relativos ordenados |

Após a correção, `npm run lint`, `npm run typecheck` e `npm run build` retornaram 0. Nos [testes com servidor](../../tests/README.md), `npm test` retornou 0 com quatro testes aprovados em cada modo. Passaram os contrastes dos tokens, a raiz, o favicon e a prévia em `/design-system` (404 em produção e 200 em desenvolvimento).

### Limites da validação

Não havia ambiente Windows disponível. Permanecem sem validação nessa plataforma os fluxos de CLI e a compatibilidade com o tratamento de comandos e `PATHEXT` de `cross-spawn`. Não identificamos regressões nos testes executados em Linux.

A auditoria reflete o catálogo consultado e a árvore do npm. Zero alertas não garante ausência de vulnerabilidades. O SHA-256 da [cópia incorporada ao Next.js 16.4.6](#achado-separado-no-nextjs) permaneceu igual ao da SEC-01. A atualização das transitivas não corrige essa cópia. A SEC-02B deve avaliar separadamente os três avisos, a distribuição do upstream e os fluxos de CLI e build em Windows.

## SEC-02B

Investigação em 26/12/2026, data de consulta das fontes abaixo. Base limpa após avanço rápido da `main` para `a663f8c378a76d0c705905f674c8170d32165b66`. Branch `security/sec-02b`, Ubuntu 26.04.1 LTS x86_64, Node 24.22.3 e npm 12.2.3 do cache local.

**Recomendação.** Acompanhar a correção oficial e priorizar a validação Windows antes de ampliar o frontend. Nenhuma estável examinada elimina os três comportamentos. Não identificamos argumentos de visitantes chegando à biblioteca. O mantenedor ainda precisa decidir como tratar o risco residual.

### Reprodução e identidade

Todos os comandos da tabela retornaram 0.

| Comandos | Resultado |
|---|---|
| `npm ci` | 197 pacotes adicionados, 204 auditados |
| `npm audit`, `npm audit --json`, `npm audit --omit=dev --json` | Zero alertas nas três consultas |
| `npm ls cross-spawn minimatch next --all`, `npm explain cross-spawn`, `npm explain minimatch` | Next 16.4.6. ESLint 10.16.0 usa cross-spawn 7.1.1 e minimatch 11.0.10. O segundo também atende config-array e typescript-estree. SEC-02A preservada |
| `npm run lint`, `npm run typecheck`, `npm run build` | Lint, typegen, tsc e Webpack aprovados |
| `npm start` com `npm test` e `npm run dev` com `TEST_SERVER_MODE=development npm test` | [Suíte](../../tests/README.md) com 4/4 por modo, contraste, raiz, favicon e prévia 404/200. Servidores locais em porta alternativa encerrados deliberadamente por SIGTERM (143 no último wait). Código 0 refere-se às suítes |

**Comprovado.** O SHA-256 de `node_modules/next/dist/compiled/cross-spawn/index.js` e do [arquivo da tag v16.4.6](https://github.com/vercel/next.js/blob/v16.4.6/packages/next/src/compiled/cross-spawn/index.js) foi `d491d28d390ba0da47cdf9b376f4adf1f1e1bec32ca2c201cbc2bfd6ea3119ce`. O npm audita pacotes resolvidos. Esse JavaScript já vem dentro de Next, sem nó independente na árvore. Alterar a transitiva do ESLint ou usar overrides para cross-spawn não recompila o arquivo.

**Atribuição forte a 7.0.3.** [Manifesto](https://github.com/vercel/next.js/blob/v16.4.6/packages/next/package.json) e [lock do Next](https://github.com/vercel/next.js/blob/v16.4.6/pnpm-lock.yaml) coincidem no importador packages/next. O [taskfile](https://github.com/vercel/next.js/blob/v16.4.6/packages/next/taskfile.js) resolve o pacote, usa ncc e redireciona os imports. O histórico mostra a [atualização para 7.0.3](https://github.com/vercel/next.js/commit/b9b556ee734a088cb516c23a0761c87e0cc02aa8) e a [mudança do ncc](https://github.com/vercel/next.js/commit/af372099a81388043eb67841dbb87347ddcac638). O manifesto compilado omite versão. Não encontramos patch equivalente às correções abaixo. Origem exata sem qualquer alteração local continua hipótese, sem reconstrução reproduzível.

### Aplicabilidade dos avisos

Comparação estática com os commits referenciados pelo GitHub. As faixas são do pacote original. No fluxo padrão de `parseNonShell`, a plataforma não Windows retorna antes do escape. No Windows, executáveis reconhecidos como .exe ou .com normalmente dispensam cmd.exe. Não executamos cargas de ataque.

| Aviso e severidade | Afetadas e primeiras corrigidas | Condição e evidência no arquivo | Exposição e confiança |
|---|---|---|---|
| [GHSA-w3gc-668g-rf8f](https://github.com/advisories/GHSA-w3gc-668g-rf8f), CVE-2026-137197, alta | <6.0.8 ou ≥7.0.0 e <7.1.1 → 6.0.8 e 7.1.1 | Comando não simples ou PATHEXT divergente pode levar cmd.exe a um lote com argumento não confiável. O código normaliza e escapa o nome sem as [proteções de resolução e aspas](https://github.com/moxystudio/node-cross-spawn/commit/4a15965b05415e9f817315206771b25558804b16) | Proteção ausente com alta confiança. Aplicabilidade condicional, confiança média para a variante específica, pois a cópia antecede inclusive a correção B. Nenhum comando composto com argumento de visitante identificado |
| [GHSA-ghv9-86vm-4v8m](https://github.com/advisories/GHSA-ghv9-86vm-4v8m), CVE-2026-137199, crítica | <6.0.7 ou ≥7.0.0 e <7.1.0 → 6.0.7 e 7.1.0 | Lote que repassa argumentos não confiáveis causa segunda interpretação. O escape adicional fica restrito ao padrão .bin/*.cmd, sem a [generalização upstream](https://github.com/moxystudio/node-cross-spawn/commit/1b71aa519a2e4f97d1f3ee27f0e2fc24ba17cf1a) | Aplicável com alta confiança estática. Gerenciador resolvido como npm.cmd é cenário local possível, sem argumento externo observado |
| [GHSA-3xgq-45jj-v275](https://github.com/advisories/GHSA-3xgq-45jj-v275), CVE-2024-21538, alta | <6.0.6 ou ≥7.0.0 e <7.0.5 → 6.0.6 e 7.0.5 | Argumento muito grande e estruturado no escape pode consumir CPU. escapeArgument mantém as duas substituições com repetição de barras antes de aspas ou fim, sem [controle de retrocesso](https://github.com/moxystudio/node-cross-spawn/commit/5ff3a07d9add449021d806e45c4168203aa833ff) e [ajuste posterior](https://github.com/moxystudio/node-cross-spawn/commit/640d391fde65388548601d95abedccc12943374f) | Aplicável com alta confiança estática ao escape Windows. Sem entrada desse tipo identificada nas rotas ou scripts. Impacto temporal não medido |

### Caminhos de execução

Busca literal em dist/**/*.js, agrupando duplicatas ESM. Em processos locais separados, um preload CommonJS temporário via NODE_OPTIONS registrou carregamentos e chamadas da função principal, sem gravar argumentos ou ambiente. Repetimos build e desenvolvimento com identificação do chamador e comparação com process.execPath. O rastreio não cobre .sync, imports indiretos arbitrários nem todas as opções da CLI.

| Contexto | Origem e observação |
|---|---|
| Desenvolvimento Webpack | Uma chamada por execução observada em `lib/typescript/runTypeScriptCli.js` via Node. O helper recebe caminho do tsc, opções internas como --showConfig e --project, diretório e configuração do projeto sob controle dos colaboradores e ambiente herdado. Typecheck separado carregou sem chamada observada |
| Build Webpack | Cinco chamadas em cada build. Na repetição todas partiram do mesmo helper com process.execPath. Espera-se node.exe em Windows, ainda sem confirmação |
| Instalação auxiliar | `lib/helpers/install.js` usa gerenciador selecionado pelo projeto e ambiente, lista de dependências, flags internas, raiz e ambiente herdado. Pode ocorrer ao faltar dependência. Sem chamada observada na instalação completa durante dev/build |
| CLI opcional | Em `cli/`, next-info verifica ferramentas e binários locais, next-test chama Playwright do projeto com opções da CLI e next-upgrade usa executor de pacotes. Em `lib/upgrade/`, model-discovery, harness e run-child-process usam comandos, caminhos, opções e argumentos selecionados pelos chamadores. Dependem do operador, checkout e PATH. Não executados pelos scripts atuais |
| [CI](../../.github/workflows/ci.yml) | Ubuntu, Node 24.15.0, mesmos scripts de build e produção. Código e configuração do PR influenciam o processo. Inferência pelo workflow, sem rastreio remoto. Ramo Windows fora desse runner |
| Produção local | next start carregou o módulo sem chamada principal observada na suíte |
| HTTP | Raiz, favicon e /design-system não encaminham dados de visitantes aos comandos identificados. A chamada em desenvolvimento não comprova controle por requisição. Cobertura limitada às rotas e condições atuais |

**Windows pendente.** Host Linux sem sessão Windows disponível. Em máquina Windows autorizada, registrar SO, arquitetura, Node 24, npm 12.2.3 e shells. Repetir instalação limpa, lint, tipos, build, servidores e as duas suítes em PowerShell e cmd. Conferir resolução de node.exe, npm.cmd, caminhos com espaços e PATHEXT padrão e divergente em processos isolados com comandos benignos de versão e argumentos fictícios. Verificar CLI de diagnóstico e registrar chamadas e resultados sem dados pessoais. Faltam confirmação dos ramos de escape, compatibilidade e impacto real nessa plataforma.

### Distribuições e compatibilidade

`npm view next versions --json` identificou quatro estáveis posteriores. Para cada versão, baixamos o tarball do [registro npm](https://registry.npmjs.org/next), validamos SHA-512 contra dist.integrity e extraímos apenas package/dist/compiled/cross-spawn/index.js em diretório temporário. **16.5.0, 16.5.1, 16.5.2 e 16.5.3 repetiram integralmente o SHA-256 acima.** Não há candidata estável comprovada nesse conjunto.

Notas de [16.5.0](https://github.com/vercel/next.js/releases/tag/v16.5.0), [16.5.1](https://github.com/vercel/next.js/releases/tag/v16.5.1), [16.5.2](https://github.com/vercel/next.js/releases/tag/v16.5.2) e [16.5.3](https://github.com/vercel/next.js/releases/tag/v16.5.3) consultadas. A 16.5.2 anuncia outras correções de segurança cuja aplicabilidade fica fora deste diagnóstico. A [issue #83459](https://github.com/vercel/next.js/issues/83459) e a [PR #83592](https://github.com/vercel/next.js/pull/83592) permaneciam abertas. A proposta de 7.0.5 cobre apenas C pelas faixas. Busca por título e histórico do arquivo não exclui trabalho ainda não publicado.

Nas quatro versões, Node ≥20.9.0 inclui 24 e os peers ^19.0.0 admitem React e React DOM 19.3.1. PostCSS interno 8.5.23 é distinto do direto 8.5.34. Sem exigência identificada de troca do npm 12.2.3. Sem candidata corrigida, não há como determinar mudanças obrigatórias futuras. Nenhuma dessas versões foi instalada no projeto.

Para uma futura candidata, revisar notas de migração, manifesto, lock e alinhamento de @next/eslint-plugin-next. Validar instalação com npm fixado, ESLint 10.16.0 e typescript-eslint 8.74.0, typegen e TypeScript 6.0.3, pipeline Tailwind e plugin PostCSS 4.3.5, Webpack explícito em dev/build, App Router e isolamento da prévia. Repetir CI e matriz Windows. Regressões possíveis incluem tipos gerados, CSS, seleção de arquivos e publicação indevida da prévia.

### Alternativas para decisão

| Opção | Benefício e risco residual | Compatibilidade, esforço e impacto | Pré-requisito e homologação | Reversão |
|---|---|---|---|---|
| Atualizar quando corrigido | Remove os comportamentos comprovadamente tratados. Restam regressões e riscos de entrada | Médio, revisão da stack e possível adaptação dos scripts | Artefato novo com as três correções verificadas, diff, testes Linux e Windows e CI | Reverter a atualização e restaurar lock, reabrindo o risco |
| Aguardar upstream | Evita migração sem benefício para estes avisos. Mantém os três riscos | Baixo, stack igual, requer acompanhamento | Definir responsável e revisão a cada release ou mudança de exposição. Conferir novamente bytes e código | Antecipar mitigação ou atualização |
| Mitigar temporariamente | Limitar ferramentas opcionais e entradas não confiáveis no Windows reduz exposição, preserva código afetado | Baixo a médio, pode restringir trabalho local | Autorização específica, delimitar comandos e validar fluxos permitidos e restritos | Retirar restrição após reavaliação |
| Adiar expressamente | Sem ganho técnico, exposição pode mudar | Baixo imediato, sem mudança de stack ou rotina | Decisão registrada pelo mantenedor com prazo, justificativa e gatilhos de revisão | Reabrir tratamento a qualquer momento |

Nenhuma alternativa aplicada. Se surgir distribuição corrigida, propor SEC-03 para verificar o artefato, atualizar em escopo próprio e validar a matriz acima. Se a exposição mudar antes disso, reavaliar a mitigação com o mantenedor.

## SEC-02C

Em 26/12/2026, a análise encontrou **motivo independente para propor atualização antes de expandir o frontend**. O Next 16.4.6 está nas oito faixas da [release 16.5.2](https://github.com/vercel/next.js/releases/tag/v16.5.2). Nenhum caminho completo de exposição foi identificado na fundação. A primeira estável da série 16 que cobre os oito é 16.5.2. Ela mantém os três riscos da [SEC-02B](#sec-02b). Recomendação sujeita a revisão, homologação e decisão expressa.

### Reprodução local

Árvore limpa, avanço rápido da main até `91efdcb904cabe547ad403c92425e391457bb878`, branch `security/sec-02c`. Ubuntu 26.04.1 LTS x86_64, Node 24.22.3. O npm padrão era 11.19.1. Usamos 12.2.3 já disponível no cache via PATH, com telemetria do Next desativada.

| Comandos | Saída e evidência |
|---|---|
| `npm ci` | 0, 197 adicionados, 204 auditados |
| `npm audit`, `npm audit --json`, `npm audit --omit=dev --json` | 0 cada, zero alertas, inclusive sem novos alertas de produção |
| `npm ls --depth=0`, `npm ls next react react-dom cross-spawn minimatch --all` | 0 cada, Next 16.4.6, React e React DOM 19.3.1 compartilhados |
| `npm explain cross-spawn`, `npm explain minimatch` | 0 cada, ESLint usa 7.1.1 e 11.0.10 respectivamente, minimatch também por config-array e typescript-estree. SEC-02A preservada |
| `npm run lint`, `npm run typecheck`, `npm run build` | 0 cada, tipos e build Webpack aprovados, rotas estáticas |
| `npm start -- --port 32417` e `npm run dev -- --port 32417` | [Testes](../../tests/README.md) com TEST_BASE_URL=http://127.0.0.1:32417 e TEST_SERVER_MODE=production ou development. `npm test` 0 nos dois modos, 4/4 cada, contraste, raiz, favicon e prévia 404/200 respectivamente. Encerramento deliberado dos grupos por SIGTERM, wait 143 em ambos |

### Fontes e limites do levantamento

Consultas em 26/12/2026. Comparamos os intervalos de next dos [87 registros do projeto](https://api.github.com/repos/vercel/next.js/security-advisories?per_page=100) com 16.4.6 e as quatro estáveis posteriores, usando semver e removendo vírgulas entre comparadores. Conferimos patches e notas de versão. O [catálogo global por pacote](https://api.github.com/advisories?ecosystem=npm&affects=next&per_page=100) devolveu 84 registros, nenhum intervalo correspondente à instalada ou às duas candidatas. Os oito de dezembro constavam no projeto. Não sabemos a causa da diferença. O npm depende da catalogação e da árvore resolvida, não inspeciona cada biblioteca compilada nem avalia configurações. Zero alertas não garante segurança.

Quatorze registros antigos do projeto coincidiram por limites superiores ausentes. Dez já apontavam patches anteriores à base. Para os quatro com patch 16.3.? (GHSA-39w2-rjm5-chcv, GHSA-4jqv-mc3x-m676, GHSA-mcj8-r9mp-w47p e GHSA-f87g-xv8r-7p7x), o catálogo global especifica 16.3.8 para servidor dev, caches SSG/ISR e metadados dinâmicos. Excluídos por versão. Os dois avisos mais recentes do [React](https://github.com/facebook/react/security/advisories), [RSC](https://github.com/facebook/react/security/advisories/GHSA-xqc2-xf4c-x3h3) e [Server Functions](https://github.com/facebook/react/security/advisories/GHSA-h3gv-c5rc-p453), indicam 19.3.1 na linha 19.3 dos pacotes de servidor. A versão do React direto não certifica o RSC incorporado. Não identificamos aviso correspondente aberto para Next 16.4.6 nas faixas consultadas. Sem auditoria exaustiva de binários, canários ou vulnerabilidades inéditas.

### Inventário e evidências

Cada linha reúne GHSA e CVE da mesma falha. Todos publicados em 15/12/2026 e atualizados em 17/12/2026 UTC. Severidade e CVSS 4.0 do projeto. **Todos** incluem 16.0.0 a 16.5.1 inclusive, corrigidos em 16.5.2. Na outra linha, a tabela informa o início da faixa, com fim inclusivo 15.5.29 e patch publicado 15.5.31. Não inferimos o estado de 15.5.30.

| Fonte primária | CVE | Gravidade | Início anterior | Condição e impacto |
|---|---|---|---|---|
| [GHSA-7v27-pfr2-q832](https://github.com/vercel/next.js/security/advisories/GHSA-7v27-pfr2-q832) | CVE-2026-154799 | Alta 8,2 | 15.5.0 | PNG de origem remota controlada por terceiros admitida por remotePatterns pode esgotar memória no otimizador próprio. |
| [GHSA-ccxq-p9j9-rxm5](https://github.com/vercel/next.js/security/advisories/GHSA-ccxq-p9j9-rxm5) | CVE-2026-154807 | Moderada 6,3 | 15.0.0 | Turbopack e next/font/google com interceptação e certificado aceito de autoridade comprometida permitem adulterar CSS/fontes e induzir acessos internos no dev ou build. |
| [GHSA-8887-pcm3-cj28](https://github.com/vercel/next.js/security/advisories/GHSA-8887-pcm3-cj28) | CVE-2026-154800 | Alta 8,2 | 15.5.0 | Otimizador próprio recebe TIFF controlado por terceiros via mesma origem, com risco de falta de memória e parada. |
| [GHSA-v7pf-f7p7-pj9g](https://github.com/vercel/next.js/security/advisories/GHSA-v7pf-f7p7-pj9g) | CVE-2026-154810 | Moderada 6,0 | 15.2.1 | Prefetch de Link do App Router com href influenciado por terceiros pode executar script ao visualizar a página e ler dados autenticados. CSP e CORS influem. |
| [GHSA-88fg-wmqf-r2vf](https://github.com/vercel/next.js/security/advisories/GHSA-88fg-wmqf-r2vf) | CVE-2026-154801 | Alta 8,2 | 15.5.0 | Em servidor próprio, GET contínuo de Route Handler sem HEAD explícito mantém produção sem consumo no HEAD automático, com perda de disponibilidade por memória. |
| [GHSA-rq6j-fh97-5944](https://github.com/vercel/next.js/security/advisories/GHSA-rq6j-fh97-5944) | CVE-2026-154808 | Alta 8,2 | 15.0.0 | Em hospedagem própria, distDir servido como estático expõe artefatos e chave de Actions. Recuperar valores exige também o conteúdo cifrado correspondente. |
| [GHSA-v3w4-h9c5-whmh](https://github.com/vercel/next.js/security/advisories/GHSA-v3w4-h9c5-whmh) | CVE-2026-154809 | Moderada 6,9 | 15.5.0 | Proxy autoriza por matcher de consulta e destino confia na guarda, mas interpreta outro valor de parâmetro repetido. Possível acesso indevido. |
| [GHSA-4f2j-f7g9-g3gf](https://github.com/vercel/next.js/security/advisories/GHSA-4f2j-f7g9-g3gf) | CVE-2026-154798 | Alta 8,2 | 13.0.0 | Na Vercel, uma Server Action redireciona por rota interna para origem externa não confiável. Cabeçalhos de cache e token OIDC podem vazar, com possível comprometimento do cache e requisições indevidas. |

### Matriz de exposição e prioridade

[App Router](../../src/app) com componentes de servidor, raiz temporária e [prévia](../../src/app/design-system/page.tsx) protegida por NODE_ENV e notFound. Build estático inclusive para a rota gerada de erro. Favicon local. Sem rotas dinâmicas de produto, Actions, handlers próprios, Proxy, revalidação explícita, cache personalizado, fetch externo ou integração Supabase. A [configuração](../../next.config.mjs) só desativa agentRules e devIndicators, sem headers, redirects ou rewrites próprios. Não presumimos CSP protetora. Dev e start locais em loopback não comprovam isolamento em hospedagem futura.

Inspeção estática em `node_modules/next/dist` da base. Em `server/image-optimizer/transform.js`, PNG é processado e TIFF não consta em BYPASS_TYPES. Em `server/route-modules/app-route/helpers/auto-implement-methods.js`, HEAD herda GET. Em `shared/lib/router/utils/prepare-destination.js`, matchHas pode escolher o último valor. Em `server/app-render/action-handler.js`, há fetch de redirecionamento, e em `client/app-dir/link.js`, suporte a prefetch. Esses trechos confirmam mecanismos parciais. Para distDir e confiança em certificados usamos o aviso e a configuração. Nenhuma exploração, interceptação ou sobrecarga foi ensaiada. A manifestação integral permanece sem confirmação experimental.

A chave é o sufixo numérico da CVE acima. Em todas as linhas a **versão está incluída**. A significa “Aplicável, mas sem exposição identificada nas condições examinadas”. C significa “Condicional a determinado recurso ou configuração”. N significa “Não aplicável, mediante evidência” ao fluxo atual. Nenhum caso de “Aplicável com exposição identificada”. Confiança refere-se ao diagnóstico atual. A exposição futura é condicional, com confiança média porque implementação e hospedagem estão abertas.

| CVE | Severidade | Hoje e controle observado | Exposição futura e risco residual | Confiança | Prioridade e motivo |
|---|---|---|---|---|---|
| 154810 | Moderada | C, sem Link com destino externo variável | RF08/16, links de conteúdo podem expor sessões administrativas por XSS | Alta | P1, navegação está entre os próximos componentes |
| 154800 | Alta | A, otimizador padrão, sem upload ou rota que entregue bytes arbitrários | RF15, mídia de mesma origem pode parar o serviço | Alta | P2, corrigir antes de servir uploads |
| 154799 | Alta | A, sem remotePatterns nem domínio remoto liberado | RF15, Storage com escrita não confiável pode interromper serviço | Alta | P2, antes de liberar origem remota |
| 154809 | Moderada | C, sem Proxy nem recursos privados | RF11–18, acesso a agenda e leads se a guarda for exclusiva no Proxy | Alta | P2, antes de proteger operações privadas |
| 154798 | Alta | C, sem Actions nem cadeia de redirects | RF07/11, perda de credenciais se adotados esse fluxo e a plataforma | Alta | P2, revisar antes de Actions e hospedagem |
| 154801 | Alta | C, sem GET contínuo | RF06/12, indisponibilidade se houver streaming persistente | Alta | P2, antes de ativar streaming, dispensável para consulta pontual |
| 154808 | Alta | N, saída padrão .next fora de public | Publicação incorreta pode expor chaves mesmo sem tela administrativa | Alta | P2, verificar raiz pública antes de publicar |
| 154807 | Moderada | N, Webpack explícito e WOFF2 locais em globals.css | Troca simultânea de bundler e fontes pode contaminar build | Alta | P3, reabrir ao mudar pipeline ou origem das fontes |

Nos [requisitos](../produto/requisitos-e-aceite.md), formulário alternativo, disponibilidade, eventos internos, gestão de mídia e administração com MFA são planejados. Reserva automática e login de clientes estão fora do escopo. D19 prevê Supabase, sem provisionamento. Antes de processar dados de responsáveis, validar destino e origem dos links, autorização no servidor, RLS e separação entre cache público e dados privados. Não coletar dados identificáveis de crianças. Manter as restrições de autorização de imagens. Actions, Proxy, streaming e exposição de Storage pelo otimizador são hipóteses. A agenda pública não deve revelar registros privados.

### Candidatas e compatibilidade

`npm view next versions --json` e metadados do [registro](https://registry.npmjs.org/next) indicaram apenas quatro estáveis superiores na série 16. [16.5.0](https://github.com/vercel/next.js/releases/tag/v16.5.0) e [16.5.1](https://github.com/vercel/next.js/releases/tag/v16.5.1) mantêm os oito. 16.5.2 e [16.5.3](https://github.com/vercel/next.js/releases/tag/v16.5.3) cobrem todos pelas faixas. A última inclui mudança em @next/mcp, sem benefício adicional comprovado para estes avisos. Sem novo aviso específico ou regressão impeditiva identificada nas fontes consultadas. Não houve ensaio de candidata. Nenhuma distribuição nova exigiu baixar artefatos. Reutilizamos a verificação de integridade da SEC-02B. SHA-256 local de cross-spawn confirmado novamente como `d491d28d390ba0da47cdf9b376f4adf1f1e1bec32ca2c201cbc2bfd6ea3119ce`.

As quatro aceitam Node ≥20.9 e peers React/DOM ^19.0.0. Node 24.15.0 da CI e 24.22.3 local e React/DOM 19.3.1 atendem. O [guia da série 16](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx) admite --webpack. Não identificamos migração obrigatória adicional nem exigência de mudar npm 12.2.3. Conferidos manifesto, lock e árvore instalada. Em eventual SEC-03, atualizar pin e lock, avaliar alinhamento de @next/eslint-plugin-next 16.4.6, conferir transitivas e integridade. Revalidar regras e arquivos selecionados por ESLint 10.16.0 e typescript-eslint 8.74.0, tipos gerados com TypeScript 6.0.3, CSS do Tailwind e @tailwindcss/postcss 4.3.5 com PostCSS direto 8.5.34 e interno 8.5.23. Comparar rotas, CSS, fontes, cache e isolamento da prévia, repetir auditorias, build, suítes e CI Linux. Os testes atuais não cobrem os oito cenários.

### Alternativas e encaminhamento

O conjunto N reúne os oito avisos acima. O conjunto W conserva separadamente CVE-2026-137197 (resolução e PATHEXT), CVE-2026-137199 (repasse por lote) e CVE-2024-21538 (CPU no escape). Mantêm-se as condições, confiança e limitações da SEC-02B. Estimativas qualitativas para planejamento, sem autorização de execução.

| Opção | Benefício e riscos remanescentes | Compatibilidade, esforço e efeito | Pré-requisito, evidência para homologação e reversão |
|---|---|---|---|
| A, manter até decisão antes da expansão | Evita regressão imediata, nenhuma correção, N e W | Stack atual, baixo, restringe avanço | Exigir decisão e inventário de rotas inalterado. Reabrir com mudança de entrada ou exposição e migrar para B |
| B, avaliar 16.5.2 e comparar 16.5.3 | Corrige N, mantém W | Compatibilidade documental favorável, médio, reservar rodada antes da expansão | SEC-03 autorizada e matriz acima mais Windows. Reverter commit de atualização, restaurar lock e repetir npm ci e testes, reabrindo N |
| C, distribuição conjunta | Nenhuma comprovada, N e W continuam até prova | Compatibilidade e esforço indeterminados, espera bloqueia avanço | Exigir GHSA, integridade, comparação estática de W e matriz B quando surgir versão. Mesma reversão de B |
| D, restringir recursos | Reduz caminhos sem corrigir N ou W | Baixo enquanto ausentes, limita links, mídia e operações | Conferir configuração e revisão de entradas a cada mudança. Retirar restrições temporárias somente após correção validada |
| E, aguardar upstream para W | Possível rodada única, nenhuma correção agora, posterga N | Baixo monitoramento, custo de atraso incerto | Rever a cada release ou antes de qualquer expansão, o que vier primeiro. Exigir evidência de C ou encerrar espera por B |

**Recomendação técnica.** Sem P0 demonstrado. Propor antecipar a decisão sobre SEC-03 (B, P1), sem esperar correção de W. Até lá, manter loopback, fontes locais, saída privada, destinos fixos ou validados, sem mídia não confiável e sem argumentos externos em CLI. Se houver streaming, prever HEAD próprio. Aplicar autorização no destino independentemente de Proxy. Para TIFF e PNG, restringir entradas reduz exposição, sem substituir o patch. Reavaliar imediatamente se houver caminho ativo, mudança de hospedagem ou novo aviso.

Na SEC-02D independente, seguir a matriz Windows da [SEC-02B](#caminhos-de-execução), incluindo PowerShell e cmd, node.exe e npm.cmd, espaços, PATHEXT, repasse de argumentos fictícios curtos, instalação, lint, tipos, Webpack e testes nos dois modos. Comparar com Linux e repetir em candidata somente sob autorização. Sem teste de exaustão. Para continuidade controlada, exigir revisão, homologação, decisão expressa sobre riscos e validação Windows, escopo autorizado e nova verificação antes de ativar cada recurso. Frontend não liberado.

## SEC-03

**Decisão vigente (D41, 26/12/2026).** Com a [PR #9 integrada](https://github.com/bernardowillian/diversao-sem-fio-kids/pull/9), encerra-se a preparação técnica para desenvolvimento local em Linux. O mantenedor autorizou continuidade controlada por tarefa com as precauções abaixo. Esta decisão substitui as condições anteriores de bloqueio do frontend e de validação obrigatória no Windows (SEC-02D). Os riscos da cópia incorporada permanecem documentados. Sem deploy ou aceitação irrestrita de riscos. Reavaliar apenas diante de fato novo relevante.

Em 26/12/2026, Next.js e @next/eslint-plugin-next passaram de 16.4.6 para [16.5.3](https://github.com/vercel/next.js/releases/tag/v16.5.3), última estável no npm, compatível com Node 24 e React/DOM 19.3.1. Preferimos o patch estável mais recente da mesma série. A mudança adicional de @next/mcp não acrescenta correção conhecida aos oito casos. Os [avisos oficiais](https://github.com/vercel/next.js/security/advisories) vinculados na SEC-02C confirmam [16.5.2](https://github.com/vercel/next.js/releases/tag/v16.5.2) como primeiro patch da série 16 para CVE-2026-154798, CVE-2026-154799, CVE-2026-154800, CVE-2026-154801, CVE-2026-154807, CVE-2026-154808, CVE-2026-154809 e CVE-2026-154810. Correção verificada por faixa e versão instalada. As suítes não reproduzem esses cenários. Sem novo aviso aplicável identificado na consulta a Next, React e auditorias npm.

O lock gerado pelo npm alinha @next/env e SWC, inclui @next/safe-image-optimization 0.0.5 e variantes, atualiza @swc/helpers de 0.5.23 para 0.5.24 e mantém tslib 2.9.1. URLs e integridades dos 25 registros de pacotes alterados conferidas com o registro npm. Nenhum outro pin direto mudou. O Next acrescentou instruções ao AGENTS.md apesar de agentRules desativado. Desativamos também experimental.agentUpgrade, que gerencia lembretes para agentes. Repetimos lint, tipos, build e suítes sem nova alteração no manual.

**Linux** com Node 24.22.3 e npm 12.2.3. npm ci, npm ls --all, lint, typecheck e build Webpack aprovados. npm audit completo e --omit=dev com zero achados. SEC-02A preservada com cross-spawn 7.1.1 e minimatch 11.0.10. Mesmos arquivos e resultados do ESLint e mesma configuração efetiva na raiz do App Router (page.tsx). npm test passou 4/4 em cada servidor. Contraste, raiz 200, favicon ICO 200 e prévia 200 com noindex em desenvolvimento e 404 sem o título em produção. CSS da raiz servido nos dois modos, cache HIT em produção e no-store em desenvolvimento.

**Pendência distinta da árvore npm.** O SHA-256 de next/dist/compiled/cross-spawn/index.js na instalação limpa permanece `d491d28d390ba0da47cdf9b376f4adf1f1e1bec32ca2c201cbc2bfd6ea3119ce`. Nenhuma estável posterior disponível. Permanecem CVE-2026-137197, CVE-2026-137199 e CVE-2024-21538 nas condições da [SEC-02B](#sec-02b). O helper TypeScript continua usando process.execPath e a CLI contém outros consumidores, inclusive rotinas opcionais de upgrade. Não identificamos entrada HTTP das rotas atuais chegando aos comandos. A resolução e o escape no Windows dependem do ambiente e dos argumentos. Manter loopback, checkout, PATH e PATHEXT confiáveis, instalação completa e argumentos internos curtos, sem repassar dados externos à CLI. Override npm não substitui o código compilado. Reavaliar artefato e matriz ao sair nova distribuição, mudar a origem dos argumentos ou ampliar a exposição. À época da análise, a continuidade ainda aguardava decisão.

### Windows (roteiro opcional da SEC-02D)

Sem sessão Windows disponível. Em máquina autorizada com Node 24 compatível e npm 12.2.3, usar checkout limpo do SHA da PR em diretório com espaços. Repetir em PowerShell e cmd, um por vez, a partir da raiz. Registrar versões e resultados sem caminhos pessoais. Conferir os executáveis antes de prosseguir. O ensaio varia PATHEXT apenas no processo Node temporário e verifica um argumento único com espaço e a versão do npm via lote.

```text
git rev-parse HEAD
where.exe node.exe
where.exe npm.cmd
node.exe -p "[require('os').release(),process.arch,process.version,process.env.PATHEXT]"
npm.cmd -v
npm.cmd ci
node.exe -e "const s=require('next/dist/compiled/cross-spawn').sync,a=require('node:assert/strict'); for(const ext of [process.env.PATHEXT,'.EXE;.CMD;.BAT;.COM']){process.env.PATHEXT=ext; const r=s('node',['-p','process.argv[1]','teste local'],{encoding:'utf8'}),n=s('npm.cmd',['--version'],{encoding:'utf8'}); a.equal(r.status,0); a.equal(r.stdout.trim(),'teste local'); a.equal(n.status,0); a.equal(n.stdout.trim(),'12.2.3'); console.log('OK',ext)}"
npm.cmd run lint
npm.cmd run typecheck
npm.cmd run build
npm.cmd start
```

No segundo terminal do mesmo shell, executar a primeira dupla abaixo para produção. Encerrar o servidor com Ctrl+C no primeiro, iniciar `npm.cmd run dev` e executar a segunda dupla no segundo. Esperar 4/4 em cada modo. Encerrar o servidor e conferir `git status --short`.

PowerShell

```powershell
Remove-Item Env:TEST_SERVER_MODE -ErrorAction SilentlyContinue
npm.cmd test
$env:TEST_SERVER_MODE = "development"
npm.cmd test
Remove-Item Env:TEST_SERVER_MODE
```

cmd

```bat
set "TEST_SERVER_MODE="
npm.cmd test
set "TEST_SERVER_MODE=development"
npm.cmd test
set "TEST_SERVER_MODE="
```
