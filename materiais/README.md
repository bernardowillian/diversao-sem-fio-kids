# Materiais institucionais

Inventário canônico de procedência, localização, situação e autorização dos materiais. Consolidado na ORG-01C em 24/12/2026.

- `materiais/`: fontes institucionais e referências (versões tratadas para o repositório).
- `docs/design/`: referências de tela, incluindo pranchas e protótipos.
- `public/`: somente os ativos efetivamente usados pelo site. Nada foi movido para lá.

O repositório é público ([D37](../docs/DECISOES.md)): o que é versionado pode ser acessado e copiado por terceiros. **Estar aqui não aprova o uso no site.**

## Autorização

- [D30](../docs/DECISOES.md): o mantenedor confirmou autorização da empresa e dos responsáveis pelas crianças para uso e armazenamento.
- [D39](../docs/DECISOES.md): o mantenedor confirmou que ela cobre a divulgação pública das fotos de crianças e que as ilustrações e telas podem ser publicadas.

As provas ficam fora do repositório e não foram examinadas. Continuam proibidos credenciais, segredos, dados privados de clientes, documentos comprobatórios e informações pessoais desnecessárias. Direitos de terceiros seguem valendo.

**Licenças:** autoria e termos de licença das ilustrações, fotos de produtos e elementos gráficos **não foram informados**. Confirmar antes de usar no site.

## Versionados

Classes: **atual** (fonte vigente), **experimental** (D31, não é requisito) e **histórica**.

| Arquivo | Finalidade | Procedência | Classe | Tratamento |
|---|---|---|---|---|
| [`portfolio/portfolio-diversao-sem-fio-kids.pdf`](portfolio/portfolio-diversao-sem-fio-kids.pdf) | Portfólio comercial, 25 páginas, pacotes e preços | PDF feito no Canva, entregue pelo mantenedor | Atual (fonte comercial; validações seguem abertas) | Otimizado, ver abaixo |
| [`identidade-visual/ilustracoes/`](identidade-visual/ilustracoes/) `balao`, `bandeirola`, `loja`, `padaria` (SVG) | Ilustrações | ZIP de design de 19/12/2026 | Atual, para a próxima revisão visual | Cópia sem alteração; PNGs equivalentes omitidos |
| [`identidade-visual/fundos/`](identidade-visual/fundos/) `fundo-loja`, `fundo-padaria` (PNG) | Fundos | Mesmo ZIP | Idem | Cópia sem alteração; sem versão SVG |
| [`identidade-visual/elementos/`](identidade-visual/elementos/) `nuvem-1`, `nuvem-2`, `elipse-1`, `elipse-2` (SVG) | Elementos decorativos | Mesmo ZIP | Idem | PNGs @2x omitidos |
| [`identidade-visual/paleta/paleta.png`](identidade-visual/paleta/paleta.png) | Paleta | Mesmo ZIP | Proposta; não altera o Design System | Cópia sem alteração |
| [`referencias-experimentais/telas1-home.webp`](referencias-experimentais/telas1-home.webp) | Tela inicial, componentes | `Telas1.pdf` do mesmo ZIP | Experimental | Rasterizada e higienizada |
| [`referencias-experimentais/telas2-orcamento.webp`](referencias-experimentais/telas2-orcamento.webp) | Tela de orçamento | `Telas2.pdf` do mesmo ZIP | Experimental | Rasterizada e higienizada |
| [`instagram/perfil-cabecalho.webp`](instagram/perfil-cabecalho.webp) | Cabeçalho do perfil profissional | `instagram-1.png` | Histórica (captura de 27/11/2026) | Recorte e ocultação |
| [`instagram/grade-publicacoes.webp`](instagram/grade-publicacoes.webp) | Grade de publicações | `intagram-2.png` e `intagram-3.png` | Histórica | Recorte, união sem repetições e desfoque |
| [`instagram/publicacao-logo.webp`](instagram/publicacao-logo.webp) | Publicação com o logo | `intagram-4.png` | Histórica | Somente a imagem publicada |

Paleta lida do PNG: `#FD5757`, `#AFE4FF`, `#C2AAFF`, `#B4FF98`, `#FFDC43`, `#F988EA`.

Referências de componentes e de telas experimentais são as duas imagens acima. Pranchas: [42 HTMLs](../docs/design/referencias-html/README.md). Navegação: [protótipos](../docs/design/prototipos-navegaveis/README.md).

### Portfólio otimizado

| | Original (fora do Git) | Otimizado |
|---|---|---|
| Tamanho | 171.514.237 bytes (171,5 MB) | 13.395.133 bytes (13,4 MB), redução de 92,2% |
| Páginas | 25, 1440 × 810 pt | 25, 1440 × 810 pt |
| SHA-256 (16) | `a6241aaec286fca2` | `b3056994ff6b6e57` |

Método: `pdftocairo -pdf` (preserva os emojis coloridos, que a conversão direta perdia) seguido de Ghostscript 10.06 `pdfwrite`, imagens a 144 dpi em JPEG (`QFactor 0.3`, sem subamostragem de cor), saída RGB e metadados de autoria removidos. Conferência a 50 dpi: PSNR mínimo de 31,3 dB (p. 17) e médio de 37,9 dB; inspeção visual das 25 páginas e ampliações. Os 15 preços extraídos do texto são iguais. O PDF otimizado não mantém a marcação de acessibilidade (tags) do original.

### Higienizações

- **Telas1 e Telas2:** substituídos textos ofensivos ou impróprios nas faixas de destaque, introduções, contato e itens de pacote; os itens impróprios viraram "Atividade de exemplo". A fonte dos trechos substituídos é Nunito Sans. Preços, nomes de pacotes e o formulário (que pede CPF e endereço) são fictícios ou experimentais e **não são requisitos**.
- **Instagram:** removidos abas, favoritos, barra do sistema, comentários, curtidas, seguidores e perfis de terceiros; desfocados nomes de crianças em capas e o logotipo em um uniforme escolar. O número comercial exibido no perfil permanece; sua confirmação segue aberta.
- A publicação do logo mostra uma marca d'água residual do Canva: conferir a licença antes de reutilizar.

## Fora do Git

Ficam com o mantenedor, em `fontes-dsf-kids`; nenhum foi alterado ou excluído.

| Arquivo recebido | SHA-256 (16) | Motivo |
|---|---|---|
| `Colorful Cute Illustrative Portfolio Presentation.pdf` | `a6241aaec286fca2` | Original; excede o limite do GitHub |
| `Diversao_Sem_Fi-20261224T214528Z-1-001.zip` | `c78786e7e5076805` | O ZIP integral não entra; `Telas1/2` SVG e PDF contêm os textos impróprios |
| `instagram-1.png`, `intagram-2.png`, `intagram-3.png`, `intagram-4.png` | `8ee48dbfbe05ed86`, `45e18f8100c2210c`, `e418f13c472d0a17`, `0e63e9849c91bd1e` | Dados pessoais e elementos alheios ao perfil |
| `Diversao_Sem_Fio_Kids_Pranchas_UX_UI.zip` | `6de2b59b4a4f8078` | Histórico já representado: todo o texto dos 10 SVGs consta nos HTMLs 01–10 |

## Referências externas

[Figma](https://www.figma.com/design/cSsQrJ8ye2JckTbLWBniql/Divers%C3%A3o-sem-fio-kids?node-id=0-1) e [Instagram](https://www.instagram.com/diversaosemfio.kids/): não acessados.

## Duplicações

Não copiar; já há equivalente no repositório.

| Arquivo recebido | Equivale a |
|---|---|
| `Diversao_Sem_Fio_Kids_Documento_Mestre.md` | Versão 1.0 do documento mestre (commit `a30ba1a`) |
| `Diversao_Sem_Fio_Kids_Prompt_Design.md` | [Briefing de design](../docs/historico/prompt-design-original.md), antes do aviso de histórico |
| `LEIA_ME_Handoff.md` (solto e no ZIP) | [Handoff do design](../docs/historico/handoff-original.md), antes do aviso de histórico |
| `Diversao_Sem_Fio_Kids_HTML_Figma.zip` | HTMLs 01–10 versionados |
| `DSF_Preview.png` | `Preview.png` do ZIP de pranchas |
| `00_Prototipo_Navegavel_Desktop.html` | [Protótipo desktop](../docs/design/prototipos-navegaveis/README.md) |
| `Perfil-do-instagram.txt`, `figma-do-projeto.txt` | Links acima |
| `repositório-do-projeto.txt` | Nome antigo do repositório, desatualizado |
