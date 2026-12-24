# Diversão Sem Fio Kids

Vitrine digital de recreação infantil, com painel de gestão planejado. O site vai apresentar o catálogo, a galeria e uma agenda indicativa, e encaminhar o contato para o WhatsApp. Sem checkout, pagamento ou reserva automática.

- [Manual dos executores](AGENTS.md)
- [Portal da documentação](docs/README.md)
- [Acompanhamento](docs/ACOMPANHAMENTO.md): estado atual e próximos passos

## Stack

Node.js 24, npm 12.2.3, Next.js (App Router), React, TypeScript estrito e Tailwind CSS 4. Supabase é a proposta para banco e serviços, ainda não provisionada. Versões em [arquitetura técnica](docs/arquitetura/tecnica.md).

## Execução local

Pré-requisitos: Node.js 24.15.0 ou posterior da série 24 (a CI usa [`.node-version`](.node-version)), npm 12.2.3 e acesso ao registro npm. Não é preciso `.env`, banco, conta ou serviço externo.

```sh
npm install --global npm@12.2.3   # só se a sua versão do npm for outra
npm ci
npm run dev
```

Abra [a página local](http://127.0.0.1:3000/) ou [a prévia do Design System](http://127.0.0.1:3000/design-system), que só existe em desenvolvimento. Se a porta 3000 estiver ocupada, use `npm run dev -- --port 3001`.

## Qualidade

| Comando | Finalidade |
|---|---|
| `npm run lint` | ESLint com regras Next.js, React e TypeScript |
| `npm run typecheck` | Gera os tipos do App Router e verifica o TypeScript |
| `npm run build` | Gera o build em `.next/` |
| `npm start` | Serve o build em `127.0.0.1:3000` |
| `npm test` | Contraste e HTTP, com o servidor ativo |

Para validar como na CI: `npm run build`, `npm start` e, em outro terminal, `npm test`. Para testar contra o servidor de desenvolvimento ou outra porta, veja [como testar](tests/README.md). Rode build e tipos com o servidor de desenvolvimento encerrado.

Se a instalação falhar, confira as versões e o registro com `npm ping`. No PowerShell, se `npm.ps1` for bloqueado, use `npm.cmd`.

## Segurança

Repositório público ([D37](docs/DECISOES.md)): tudo o que for versionado pode ser acessado e copiado por terceiros. Não inclua credenciais, segredos, dados privados de clientes, informações pessoais desnecessárias, evidências de autorização ou backups. Materiais e fotos seguem o [inventário de materiais](materiais/README.md).
