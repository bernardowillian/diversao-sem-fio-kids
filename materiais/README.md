# Materiais institucionais

Fonte canônica de procedência, situação e autorização dos materiais. Nenhum binário foi incorporado ainda; isso é da ORG-01C (D33).

- `materiais/`: fontes (originais ou versões de referência).
- `public/`: somente os ativos efetivamente usados pelo site. Estar em `materiais/` não autoriza publicar no site.

O repositório é público ([D37](../docs/DECISOES.md)): versionar um arquivo, mesmo em `materiais/`, já o torna acessível e copiável por terceiros. São duas permissões distintas: entrar no repositório e ser usado no site.

## Autorização

Em 24/12/2026 o mantenedor confirmou possuir autorização da empresa e dos responsáveis pelas crianças para o uso e armazenamento pretendidos dos materiais (D30). As provas ficam fora do repositório e não foram examinadas na reorganização.

Antes de incorporar cada material (ORG-01C), confirmar que a autorização cobre a divulgação pública (D37). O que não estiver coberto fica fora do Git.

Continuam proibidos credenciais, segredos, dados privados de clientes, documentos comprobatórios de autorização e informações pessoais desnecessárias. Direitos de terceiros seguem valendo.

## Inventário

Tamanhos e SHA-256 (16 primeiros caracteres) dos arquivos recebidos, conferidos em 24/12/2026. Eles estão fora do Git, com o mantenedor.

| Material | Arquivo recebido | SHA-256 | Situação |
|---|---|---|---|
| Portfólio original (25 páginas) | `Colorful Cute Illustrative Portfolio Presentation.pdf`, 171,5 MB | `a6241aaec286fca2` | Fonte comercial. Excede o limite de 100 MiB do GitHub: versão otimizada no Git e original em armazenamento autorizado (ORG-01C). Fotos de crianças e, por avaliação visual não confirmada, imagens de produtos de terceiros |
| Ilustrações e paleta (PNG e SVG) | `Diversao_Sem_Fi-20261224T214528Z-1-001.zip`, 15,7 MB | `c78786e7e5076805` | Balão, bandeirola, loja, padaria, fundos, componentes e paleta. A incorporar; confirmar licença. O ZIP não entra |
| Referências experimentais (Telas1 e Telas2) | No mesmo ZIP | — | Experimentais (D31). Contêm textos provisórios impróprios: limpar antes de incorporar |
| Pranchas anteriores (10 SVGs e prévia) | `Diversao_Sem_Fio_Kids_Pranchas_UX_UI.zip` | `6de2b59b4a4f8078` | Primeira rodada, histórica. A incorporar |
| Capturas do Instagram | `instagram-1.png`, `intagram-2.png`, `intagram-3.png`, `intagram-4.png`, 6,2 MB | `8ee48dbfbe05ed86`, `45e18f8100c2210c`, `e418f13c472d0a17`, `0e63e9849c91bd1e` | Capturas históricas. Mostram abas, favoritos e nomes de seguidores: recortar antes de incorporar |
| Figma | [Arquivo do projeto](https://www.figma.com/design/cSsQrJ8ye2JckTbLWBniql/Divers%C3%A3o-sem-fio-kids?node-id=0-1) | — | Referência externa; não acessado na reorganização |
| Instagram | [Perfil](https://www.instagram.com/diversaosemfio.kids/) | — | Referência externa; não acessado |
| Pranchas HTML (42) | [`docs/design/referencias-html/`](../docs/design/referencias-html/README.md) | — | Versionadas |
| Protótipos navegáveis (público, mobile e administrativo) | Branch [`prototipo-navegavel-desktop`](https://github.com/bernardowillian/diversao-sem-fio-kids/tree/prototipo-navegavel-desktop) | — | Só existem na branch, sem PR. Preservar a branch |

## Duplicações confirmadas na ORG-01A

Não copiar; já há equivalente no repositório.

| Arquivo recebido | Equivale a |
|---|---|
| `Diversao_Sem_Fio_Kids_Documento_Mestre.md` | Versão 1.0 do documento mestre (commit `a30ba1a`) |
| `Diversao_Sem_Fio_Kids_Prompt_Design.md` | [Briefing de design](../docs/historico/prompt-design-original.md), antes do aviso de histórico |
| `LEIA_ME_Handoff.md` (solto e no ZIP) | [Handoff do design](../docs/historico/handoff-original.md), antes do aviso de histórico |
| `Diversao_Sem_Fio_Kids_HTML_Figma.zip` | HTMLs 01–10 versionados |
| `DSF_Preview.png` | `Preview.png` do ZIP de pranchas |
| `00_Prototipo_Navegavel_Desktop.html` | O da branch de protótipo |
| `Perfil-do-instagram.txt`, `figma-do-projeto.txt` | Links acima |
| `repositório-do-projeto.txt` | Nome antigo do repositório, desatualizado |
