> **Documento histórico, não vigente.** Tarefa C01-T01 concluída; não executar novamente. [Índice do histórico](../../HISTORY.md) · [Acompanhamento](../../ACOMPANHAMENTO.md)

# C01-T01 — Fundação técnica e configuração local

Status: concluída, homologada e integrada à main em 28/11/2026. Instruções históricas; não executar novamente. Modelo recomendado: GPT-6.2 Sol, raciocínio Médio. Consulte as [evidências](../controle-de-desenvolvimento.md).

## Prompt para Codex

Você é o engenheiro responsável pela primeira tarefa de implementação de Diversão Sem Fio Kids. Trabalhe no repositório atual, em português brasileiro. Implemente apenas C01-T01, uma fundação mínima, reproduzível e sustentável para os próximos ciclos.

### 1. Contexto e inspeção

Leia integralmente AGENTS.md, docs/design/handoff-desenvolvimento.md, docs/arquitetura/arquitetura-tecnica.md, docs/arquitetura/infraestrutura-e-custos.md, docs/planejamento/documento-mestre.md, docs/planejamento/requisitos.md, docs/decisoes/registro-de-decisoes.md, docs/desenvolvimento/criterios-de-aceitacao.md e docs/desenvolvimento/controle-de-desenvolvimento.md. Consulte inventário e design system quando necessário. As 42 pranchas HTML em docs/design/referencias-html são referência visual, não código executável de produção.

Inspecione git status, árvore, branch, histórico recente, ferramentas e versões locais antes de editar. A base documental original contém src/README.md, supabase/README.md, tests/README.md e nenhum package.json; se o estado atual divergir, preserve trabalho existente e ajuste o plano sem sobrescrever. Apresente plano breve e prossiga dentro do escopo. Se houver conflito de escopo ou requisito que não possa ser resolvido pelas fontes vigentes, registre-o e não invente decisões.

### 2. Branch e Pull Request obrigatórios

Reutilize a branch existente codex/c01-t01-fundacao. Sincronize main e preserve mudanças locais; se já houver trabalho em main, preserve-o em branch própria sem descartar mudanças ou reescrever histórico. Nunca faça push direto para main. Ao terminar, commite, publique a branch e abra PR para main com título `C01-T01 — Fundação técnica e configuração local`. Inclua escopo, versões, testes reais, F01–F06, riscos, pendências e passos de homologação. Se autenticação ou permissão impedir publicação/PR, informe o erro e passos manuais; não solicite segredos. Não faça merge, auto-merge, force push ou deploy. O ChatGPT revisará o PR; o solicitante homologará e autorizará explicitamente o merge. Correções ficam no mesmo PR.

### 3. Implementação

- Criar a aplicação na raiz existente com Next.js App Router, React, TypeScript estrito e Tailwind CSS (integração compatível com a versão escolhida), usando src/app. Não criar repositório ou projeto aninhado; não substituir README, AGENTS, docs ou os 42 HTMLs. Se usar scaffolding, gerar em diretório temporário e integrar seletivamente.
- Verificar versões estáveis, suportadas e mutuamente compatíveis na documentação oficial e no ambiente disponível (Node LTS, Next, React, TS, Tailwind). Não presumir versões. Preferir npm se ainda não houver gerenciador definido; fixar versão/intervalos de runtime compatíveis, registrar versões efetivamente usadas e manter um único lockfile versionado. Não instalar pacotes desnecessários.
- Configurar scripts dev, build, start, lint, typecheck e test; ESLint compatível com a versão escolhida (sem comandos removidos), TypeScript strict, formatação consistente e teste automatizado mínimo. Usar ferramenta de teste leve, sem duplicação; documentar comandos. Preparar CI GitHub Actions para instalação pelo lockfile, lint, tipos, testes e build, com permissões mínimas, sem deploy ou secrets. Não acionar fluxos pagos ou criar infraestrutura.
- Criar somente página raiz temporária identificada como ambiente de desenvolvimento, com título do projeto, estrutura semântica, lang pt-BR, foco visível, layout fluido e sem rolagem horizontal indevida. Não implementar Home definitiva, header público/admin, catálogo, design system completo, leads, autenticação, APIs, banco, agenda ou mídia. Evitar recursos externos obrigatórios no build; nenhum dado comercial inventado. Se precisar de diretórios, criar apenas os utilizados; não multiplicar camadas vazias.
- Manter .gitignore abrangente, excluir .env reais, artefatos de build e logs; .env.example somente nomes/comentários de variáveis quando realmente necessárias. Nenhum token ou segredo. Não instalar SDKs de Supabase sem necessidade da tarefa, criar projetos Supabase, migrações, contas, serviços pagos ou configuração de deploy. Preparar arquitetura portátil; hospedagem comercial será decidida ao final.
- Documentar setup local (pré-requisitos, instalação limpa, comandos, portas, diagnóstico básico) no README sem apagar o conteúdo de produto; atualizar src/README.md e tests/README.md se o conteúdo reservado ficar desatualizado. Atualizar arquitetura técnica, controle, registro de decisões e demais documentos afetados com decisões reais, não suposições. Registrar alterações de versões e alternativas justificadas. Preservar referências estáticas.

### 4. Diretrizes permanentes

RNF01–04, RNF07–08, RNF11–13 aplicam-se à fundação na medida do escopo; AC17, AC19, AC20 e AC21 apenas parcialmente, sem declarar aceite funcional completo. Futuras tarefas implementarão WhatsApp prioritário (D22), formulário alternativo, agenda indicativa, confirmação humana, autorização de mídia e administração protegida. Sem checkout ou chat interno. Mobile-first (320, 390, 768, 1024, 1440+), WCAG 2.2 AA como alvo, sem copiar posições absolutas das pranchas. Dados de teste explicitamente fictícios. Nenhuma publicação comercial nesta tarefa.

### 5. Critérios de aceite específicos C01-T01

- F01: instalação reproduzível via lockfile (npm ci se npm adotado), dependências justificadas, versões registradas e documentação de setup correta.
- F02: lint, typecheck, testes e build executados e aprovados; servidor local inicia e / responde com a página temporária sem erros de console relevantes. Executar smoke test HTTP e, se navegador disponível, verificar 320/390/768/1024/1440px sem overflow; se indisponível, declarar pendência, não simular evidência.
- F03: CI configurada para checagens; se não puder executar remotamente, indicar que apenas checagens locais foram executadas. Sem deploy.
- F04: diff não altera nenhum dos 42 HTMLs aprovados, não inclui credenciais, dados pessoais, serviços remotos ou funcionalidades fora do escopo. Verificar git diff, arquivos novos e ignorados.
- F05: README, documentação técnica e controle refletem o que realmente foi implementado, decisões e pendências. Não marcar ciclos futuros como concluídos.
- F06: branch de tarefa publicada e PR aberto para main com evidências e link; sem merge. Se publicação bloqueada, registrar impedimento; critério permanece pendente.

Se não for possível executar algum comando por restrição de ambiente, explicitar comando, erro real, impacto e passos para reprodução; não afirmar sucesso. Corrigir falhas dentro do escopo. Não avançar para C02 nem criar outra tarefa automaticamente.

### 6. Entrega ao solicitante

Informe resumo, estrutura criada, versões, arquivos modificados, comandos para rodar localmente, resultados reais de cada verificação (aprovada/falhou/não executada), pendências e riscos. Mostre como verificar a página no navegador. Atualize controle e decisões na mesma alteração. Entregue link do PR, branch, SHA do último commit e status das checagens. O controle deve indicar implementação proposta e revisão/homologação/merge pendentes, não tarefa homologada. Não fazer merge em main, deploy ou contratação por conta própria. Aguarde validação do solicitante antes do próximo ciclo.
