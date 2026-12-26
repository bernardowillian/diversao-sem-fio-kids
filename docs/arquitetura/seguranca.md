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
