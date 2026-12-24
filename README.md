# Diversão Sem Fio Kids

Vitrine digital de recreação infantil e painel de gestão. O design inicial está aprovado e a fundação local C01-T01 foi homologada e integrada à main. A rota `/` exibe a página temporária de desenvolvimento.

## Comece aqui

- [Instruções para agentes e Codex](AGENTS.md)
- [Documento mestre](docs/planejamento/documento-mestre.md)
- [Inventário de telas](docs/design/inventario-de-telas.md)
- [Design system](docs/design/design-system.md)
- [Referências HTML](docs/design/referencias-html/README.md)
- [Controle de desenvolvimento](docs/desenvolvimento/controle-de-desenvolvimento.md)
- [Registro de decisões](docs/decisoes/registro-de-decisoes.md)

## Status atual

42 de 42 pranchas produzidas, aprovadas pelo solicitante para referência visual e versionadas. 10 primeiras importadas no Figma, demais importações não confirmadas. Aprovação de design não equivale à validação comercial pela proprietária. HTMLs são mockups estáticos, não código de produção.

## Escopo

Site público com catálogo, comparação, galeria, agenda indicativa e solicitação de orçamento; administração privada para catálogo, agenda, mídia, conteúdo e leads. Sem checkout, pagamento ou reserva automática no MVP.

Diretriz vigente (D22): WhatsApp é o canal principal de contato, orçamento e negociação. CTAs de orçamento levam diretamente à conversa com mensagem contextualizada e editável, sem exigir cadastro, formulário ou gravação de lead; não enviar mensagens automaticamente. Formulário registrado permanece alternativa opcional para quem preferir retorno da equipe, com WhatsApp destacado antes e depois. O painel organiza leads de formulário e permite registro manual de contatos recebidos pelo WhatsApp, notas/status e conversão manual em evento; não é chat, CRM complexo, checkout nem negociação dentro do site. Clique no WhatsApp não prova envio ou contratação. Não incluir PII de crianças, telefone do responsável ou observações privadas em URLs/analytics. O número da empresa precisa ser validado. Disponibilidade é indicativa; confirmação humana.

## Segurança

Este repositório está privado (confirmado em 28/11/2026). Mesmo assim, não inclua segredos, dados de clientes, fotografias identificáveis de menores, evidências de autorização, backups ou informações operacionais privadas. Consulte as pendências do documento mestre antes de publicar o site.

## Diretriz de custo e documentação

Priorizar serviços gratuitos compatíveis com uso comercial; Supabase para banco e serviços gerenciados, domínio pago por um ano, hospedagem comercial a validar. Ver [infraestrutura e custos](docs/arquitetura/infraestrutura-e-custos.md). Atualizar documentos afetados em cada entrega; não deixar instruções vigentes contraditórias.

## Desenvolvimento local

Pré-requisitos: Node.js 24 LTS (24.15.0 ou patch posterior da série 24), npm 12.2.3 e acesso ao registro npm para a instalação. A CI usa a versão do Node em [`.node-version`](.node-version). A página local dispensa arquivo `.env`, banco, conta ou serviço externo.

Se o seu Node vier com outra versão do npm, use `npm install --global npm@12.2.3` para alinhar o gerenciador antes da instalação.

Na raiz do repositório:

```sh
node --version
npm --version
npm ci
npm run dev
```

Abra [a página local](http://127.0.0.1:3000/) e confira o título “Diversão Sem Fio Kids” e a indicação “Ambiente de desenvolvimento”. Encerre o servidor com Ctrl+C. Se a porta 3000 estiver ocupada, use `npm run dev -- --port 3001` e ajuste o endereço.

| Comando | Finalidade |
|---|---|
| `npm run lint` | ESLint com regras Next.js, React e TypeScript |
| `npm run typecheck` | Gera tipos do App Router e verifica TypeScript estrito |
| `npm run build` | Gera o build otimizado em `.next/` |
| `npm start` | Serve o build local em `127.0.0.1:3000` depois de `npm run build` |
| `npm test` | Valida contraste e testa a raiz, o favicon e o HTTP 404 da prévia com `npm start` ativo |

Em caso de falha de instalação, confira as versões acima e o acesso ao registro com `npm ping`. No PowerShell, se a execução de scripts bloquear o atalho `npm.ps1`, use `npm.cmd` nos mesmos comandos. Se o teste não conectar, confirme o endereço e a porta conforme [instruções de teste](tests/README.md). Execute as checagens de build e tipos após encerrar o servidor de desenvolvimento.

Consulte a [arquitetura técnica](docs/arquitetura/arquitetura-tecnica.md) para as versões dos pacotes e o [controle de desenvolvimento](docs/desenvolvimento/controle-de-desenvolvimento.md) para as evidências da entrega.

## Prévia do Design System

Após `npm run dev`, abra [a prévia local](http://127.0.0.1:3000/design-system). Ela exibe paleta, tipografia, espaçamentos, formas e controles de foco. Use Tab para percorrer as amostras e Enter ou Espaço para abrir a demonstração. Confira as larguras de 320, 390, 768, 1024 e 1440 px, o zoom de página de 200% e a preferência de movimento reduzido no navegador.

Para validar o HTTP 404 em produção, encerre o servidor de desenvolvimento, execute `npm run build` e `npm start`, depois rode `npm test` em outro terminal. Para testar com o servidor dev ativo, consulte as [instruções de teste](tests/README.md).

A C01-T01 foi homologada e integrada à main. A revisão e a homologação da C02-T01 seguem o [handoff de desenvolvimento](docs/design/handoff-desenvolvimento.md).
