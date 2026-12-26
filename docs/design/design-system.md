# Design system e animações

Fonte canônica de tokens, tipografia, layout, componentes e movimento. Origem: seções 15–17 do [documento mestre v1.2](../historico/documento-mestre-v1.2.md).

**Situação.** A DS-01 atualiza a base homologada na C02-T01 (D29). Os fundamentos foram aprovados pelo mantenedor (D40) e a implementação aguarda homologação visual. Componentes e animações de produto continuam planejados.

## 15. Direção criativa — alternativas e recomendação

| Direção | Conceito | Força | Risco / mitigação |
|---|---|---|---|
| A. Álbum de brincadeiras | Scrapbook, polaroids, papel, aquarela suave, rabiscos do plugue, fotografia | Conecta o portfólio e Instagram, dá protagonismo aos registros, afetivo e confiável | Pode virar colagem caótica; grid firme, no máximo 2–3 elementos decorativos por bloco |
| B. Universo do faz de conta | Foguetes, abelhinhas, planetas e trajetórias, ilustrações próprias | Memorável e distintivo; funciona sem foto de menor | Pode parecer jogo/site infantil, demandar produção de ilustração; usar com moderação e CTA adulto |
| C. Festa em cores | Formas grandes e curvas, coral, blocos contrastantes, fotografia editorial | Leitura rápida, leveza técnica, ótima para catálogo | Menos artesanal; incluir contorno manual, molduras e textura pontual |

**Recomendação: A + disciplina estrutural de C**, com detalhes pontuais de B. Nome interno “Álbum de brincadeiras sem fio”. O plugue do logo pode iniciar uma linha pontilhada que conecta experiências, sem funcionar como cursor, navegação obrigatória ou mascote não aprovado. A colagem da hero e galeria tem leve inclinação; cards comerciais são alinhados para comparação. O espaço em branco é um componente da identidade, não falta de criatividade.

**Regra 70/20/10 [R]:** aproximadamente 70% áreas claras/neutras, 20% superfícies pastéis, 10% coral/acentos; não é requisito matemático. Usar uma cor pastel dominante por seção; dois tons complementares nos detalhes, não todas as cores simultaneamente. Decorar margens, nunca por trás de textos informativos. Admin predominantemente branco/creme, coral escuro nas ações, pastel só em estados/superfícies leves.

**Produção:** solicitar logo original, imagens sem marcas-d'água, direitos, ficha de cada ativo; ilustrações originais de abelha, nuvem, flor, foguete e rabiscos em SVG com textura leve (não transformar ícones operacionais em rabiscos ambíguos). Mascote opcional após aprovação, nunca personificar um serviço real sem autorização. Não usar imagens de IA de crianças fingindo ser clientes; referências ilustrativas rotuladas.

## 16. Fundamentos do Design System em código

### 16.1 Paleta / tokens

O [CSS global](../../src/app/globals.css) concentra os tokens. O Tailwind v4 publica as variáveis de `@theme static` e gera utilitários a partir dos nomes usados no código, como `bg-surface-sky`, `text-ink-muted`, `font-heading`, `text-heading-2`, `rounded-card` e `shadow-soft`. Os nomes da tabela correspondem a `--color-*`, com hífens no lugar dos pontos. Os fundos dos estados têm sufixo `-bg`.

| Token | HEX | Uso |
|---|---|---|
| brand.coral | #FD5757 | Cor amostrada do logo, ilustração, detalhes e superfícies de destaque; não texto branco pequeno |
| brand.blue | #AFE4FF | Azul da marca |
| brand.lilac | #C2AAFF | Lilás da marca |
| brand.green | #B4FF98 | Verde da marca |
| brand.yellow | #FFDC43 | Amarelo da marca |
| brand.pink | #F988EA | Rosa da marca |
| action.primary | #B82F40 | CTA com texto branco (contraste ~5,97:1) |
| action.hover | #A72F43 | Hover/pressed com branco (~6,71:1) |
| action.whatsapp | #21634D | Ação de WhatsApp com texto branco (7,10:1). Compartilha o verde-base com sucesso, com token semântico próprio |
| surface.canvas | #FFFDF8 | Creme base (contraste do texto #24343D ~12,65:1) |
| surface.white | #FFFFFF | Cards, formulários, painel |
| surface.sky | #C6EBFE | Superfície azul suave |
| surface.mint | #DDF4E7 | Verde pastel; atividade/natureza |
| surface.sun | #FFF0CA | Amarelo pastel; oficinas/agenda limitada |
| surface.lilac | #E9DEF7 | Lilás; festas temáticas |
| surface.rose | #FFE0E5 | Rosa suave; beleza ou erro com texto semântico |
| surface.peach | #FCE1D9 | Pêssego; alternância de seções |
| ink.default | #24343D | Texto e ícones |
| ink.muted | #53616D | Texto secundário sobre creme (~6,26:1) |
| border.control | #78858C | Contorno de inputs e estados necessários |
| border.subtle | #E3DDD4 | Separadores decorativos, não único limite de input |
| focus.ring | #4259A4 | Anel 3px + offset 2px, verificar fundo; ~6,46:1 sobre creme |
| status.success | #21634D / #DDF4E7 | Disponível/sucesso (~6,15:1) |
| status.warning | #805410 / #FFF0CA | Limitada/atenção (~5,81:1) |
| status.danger | #963344 / #FFE0E5 | Indisponível/erro (~5,97:1) |
| status.unknown | #53616D / #F0F3F4 | A consultar (5,71:1) |
| status.disabled | #5F6972 / #E7E7E7 | Inativo (4,53:1), com rótulo na prévia |

**Decisão de acessibilidade:** branco sobre coral original tem aproximadamente 3,14:1; #24343D sobre coral 4,09:1. Essas duas razões atendem ao mínimo de 3:1 para texto grande. O logotipo pode preservar a composição original e as ações com rótulo usam coral escuro. Validar todos os pares/estados e fundos de imagens, inclusive focus e disabled. As oito superfícies claras dão contraste de 5,09:1 a 6,57:1 ao anel de foco e de 4,93:1 a 6,37:1 ao texto secundário. `border.control` tem 3,73:1 sobre creme e 3,80:1 sobre branco. O texto desabilitado de referência (#606A73) mediu 4,46:1 sobre #E7E7E7. A C02-T01 usa #5F6972 para atingir 4,5:1 e manter o mesmo fundo. Os pastéis foram derivados das referências aprovadas.

### 16.2 Tipografia e escala

- **Nerko One** para títulos e chamadas expressivas, peso 400. WOFF2 latino local (17.984 bytes), [Fontsource 6.0.0](https://registry.npmjs.org/@fontsource/nerko-one/-/nerko-one-6.0.0.tgz), com fallback Trebuchet MS e sistema. [SIL Open Font License 1.1 e atribuição](../../src/app/fonts/OFL-Nerko-One.txt).
- **Nunito Sans** para textos, menus, botões e formulários, pesos 400, 600 e 700. WOFF2 variável latino do Google Fonts, versão de distribuição v19 (31.076 bytes), com fallback para fontes do sistema. [Binário distribuído pelo Google Fonts](https://fonts.gstatic.com/s/nunitosans/v19/pe0TMImSLYBIv1o4X1M8ce2xCx3yop4tQpF_MeTm0lfGWVpNn64CL7U8upHZIbMV51Q42ptCp7t1R-s.woff2) · [SIL Open Font License 1.1, com atribuição aos autores](../../src/app/fonts/OFL-Nunito-Sans.txt).

Os dois arquivos incluem o alfabeto latino com os acentos do português. O CSS os serve localmente com `font-display: swap`. A rota raiz provisória usa a fonte do sistema. O logotipo depende do original autorizado. Marykate e Handelson dependem de licença web.

| Estilo | Desktop / mobile (px) | Entrelinha / peso |
|---|---|---|
| Display hero | 56–64 / 36–40 | 1,12 / 400 |
| H1 interno | 44–48 / 32–36 | 1,15 / 400 |
| H2 | 36 / 28 | 1,20 / 400 |
| H3 | 24 / 22 | 1,25 / 400 |
| Corpo destaque | 18 / 18 | 1,55 / 400–600 |
| Corpo | 16 / 16 | 1,55 / 400 |
| UI/rótulo | 14 / 14 | 1,45 / 600 |
| Auxiliar | 14 / 14 | 1,40 / 400 |

A escala dos títulos usa `clamp()` com `rem` e `vw`. Texto, UI e auxiliar usam `rem` com entrelinhas sem unidade. Não reduzir campos de formulário abaixo de 16px no celular; largura de linha ideal ~45–75 caracteres. Um H1 por página, hierarquia sem saltos arbitrários. Letras maiúsculas só para pequenas etiquetas.

### 16.3 Layout e espaçamento

Base 4px; escala 4/8/12/16/20/24/32/40/48/64/80/96. Grid 4 colunas mobile (gap 12–16), 8 tablet (gap 20–24), 12 desktop (gap 24). Breakpoints sugeridos 640, 768, 1024, 1280; validar por conteúdo, incluindo 320 e 390, tablet 768 e desktop 1440. Seções 48–64 mobile e 72–96 desktop; cards padding 16–24. Formulários 640–720 max. Admin largura flexível, sidebar 232–256 quando couber; drawer abaixo de 1024.

Raios 8 (inputs), 12 (botões), 16/24 (cards), 32 (containers), pill só chips. Moldura orgânica foto ilustrativa, não para textos/campos. Sombras: leve `0 4px 16px rgba(36,52,61,.08)`, elevada `0 8px 24px rgba(36,52,61,.12)`; evitar sombra forte. Bordas controles 1–2px com contraste. Foco 3px e offset; não remover outline.

**Implementação DS-01.** Aplicar a classe por seção, sem envolver a página em um contêiner limitado. As margens usam `clamp(1rem, 4vw, 3rem)` e a unidade de espaço é 0,25rem.

| Utilitário | Medida | Aplicação |
|---|---|---|
| `layout-full` | 100% do pai | Fundos, Hero e seções imersivas |
| `layout-fluid` | Largura disponível menos as duas margens | Navbar, galerias e grades |
| `layout-reading` | Mesmas margens mínimas, máximo de 65ch | Textos longos e conteúdo de leitura |

Os intervalos entre seções usam `clamp()` em 48–64 px no mobile e 72–96 px no desktop. Os breakpoints do Tailwind são usados conforme o conteúdo. O anel tem 3 px com offset de 2 px.

**Movimento.** O CSS define instantâneo 0 ms, rápido 120 ms, base 180 ms, médio 240 ms, revelação 350 ms e decorativo 700–900 ms. As curvas são `cubic-bezier(.2,.75,.25,1)` e `cubic-bezier(.4,0,.2,1)`. Em `prefers-reduced-motion: reduce`, os tokens de duração passam a 0 ms. A prévia usa apenas transição de cor na demonstração nativa de foco e hover. [Planejamento de movimento](#17-planejamento-de-animações-e-microinterações).

**Prévia.** Execute `npm run dev` e abra [a prévia local](http://127.0.0.1:3000/design-system). A rota tem `noindex, nofollow` e responde 404 no servidor de produção. O [controle de desenvolvimento](../historico/controle-de-desenvolvimento.md#c02-t01--fundamentos-visuais-do-design-system) registra as medições; a homologação está no [acompanhamento](../ACOMPANHAMENTO.md). Os componentes, formulários, estruturas de navegação e a avaliação de acessibilidade e peso da vitrine ficam para as etapas que os implementarem.

### 16.4 Biblioteca de componentes

| Componente | Variantes / anatomia / comportamento |
|---|---|
| Button | Primário coral escuro, secundário outline, terciário texto, WhatsApp com ícone+texto; sm/md/lg (altura alvo 44/48/56); default, hover, focus, pressed, loading, disabled; CTA loading preserva largura |
| Link | Normal/hover/foco/visitado onde útil; sublinhar links no texto, ícone externo opcional |
| Header / Drawer | Desktop, sticky compacto, mobile fechado/aberto; foco e Esc; logo original |
| PackageCard | Tradicional/temática/avulso, preço visível/oculto, ativo, selecionado comparação; foto, nome, fatos, condição curta, CTA; não usar “mais popular” sem dado |
| ExperienceCard | Ilustração/foto + título e descrição; link de categoria; contraste e foco |
| PhotoFrame / AlbumCard | Orgânica/Polaroid, imagem, legenda, fallback; tilt só decorativo, foco no botão/link |
| FilterChip | Selecionado/não selecionado/foco/desabilitado; contador opcional, texto e check |
| Comparison | Cabeçalho, fatos, atividade listada/não listada, legenda; 2–3 pacotes, scroll/fallback acessível |
| Input, Select, Date | Label acima, ajuda, obrigatório/optional, máscara leve, erro com texto, sucesso, foco, disabled; placeholder não é label; select nativo quando adequado |
| Radio / Checkbox | Alvo amplo, checked/unchecked/indeterminate quando necessário; erro; uso de texto além da cor |
| CalendarDay | Passado, fora do mês, disponível, limitada, indisponível, a consultar, selecionado, hoje, foco, disabled; ícone/rótulo e contraste; legenda persistente |
| CalendarMonth | Navegação de mês, grid 7 colunas, lista acessível, painel de data; sem inferir horário |
| Accordion | Aberto/fechado, foco, heading+button, setas; conteúdo acessível |
| Badge | Status explícito com texto; “Rascunho”, “Publicado”, “Pendente”; não decorar todos os títulos |
| Dialog / Lightbox | Título, fechar, ações, foco preso, Esc, retorno do foco; mobile full-screen quando útil |
| Toast / InlineAlert | Sucesso/erro/atenção/informação; anunciado por live region; erros críticos persistem inline |
| Skeleton / Empty | Espaço reservado sem shimmer se movimento reduzido; vazio explica próximo passo |
| AdminTable / List | Cabeçalho ordenável, busca, paginação, filtros, loading/empty/error; mobile cards com rótulos |
| AdminForm / Toolbar | Grupos de campos, salvar/preview/publicar, aviso não salvo, validação e confirmação |
| MediaConsent | Estado autorização, origem, escopo, validade, evidência privada, bloqueio de publicar, retirar |
| Footer / FloatingCTA | Links legais, contatos, redes; botão flutuante sem encobrir conteúdo, esconder se CTA equivalente ativo |

**Ícones:** conjunto operacional de traço arredondado consistente (ex. Lucide 1,75–2px) com rótulos nas ações críticas; ilustrações separadas, contorno manual, textura leve, formas irregulares. Fotografias: luz natural, cores reais, momentos de atividades, detalhes de mãos/materiais, enquadramento sem exposição desnecessária; não aplicar filtros agressivos. Alt text descreve atividade, não identifica criança. Não colocar texto funcional dentro da foto.

## 17. Planejamento de animações e microinterações

| Seção / elemento | Comportamento e gatilho | Finalidade | Mobile / acessibilidade / performance |
|---|---|---|---|
| Hero: linha do plugue | Traço SVG revela uma vez, 700–900ms após hero visível | Conectar marca à narrativa | Estático no reduced motion; não atrasar H1; SVG pequeno |
| Hero: balão/nuvem | Flutuação suave 6–8px, no máximo 1–2 ciclos e repouso | Atmosfera | Desabilitar em mobile lento/reduced; sem loop infinito; transform |
| Hero: colagem | Entrada 200–350ms, opacidade e deslocamento 8px | Hierarquia e memória | Conteúdo sempre presente, sem depender de animação; reservar dimensões |
| Categorias: abelha | Percurso pontilhado curto uma vez ao entrar na seção | Identidade do PDF | Ocultar percurso animado em telas pequenas; decoração aria-hidden |
| Seções: rabisco/estrela | Pequena revelação ou brilho único 200–400ms | Marcar transição | Sem flashes; evitar scroll-jacking, parallax global ou animação obrigatória |
| Cards | Hover eleva 2px, 160–200ms; seleção check + borda | Feedback de seleção | Foco equivalente; toque sem hover; nada que mude layout |
| Botões | Pressed escala 0,98, 100–160ms; mola curta opcional | Sensação tátil | Sem bounce repetido, texto legível; reduced = mudança instantânea de cor/borda |
| Comparador | Check/contador aparece, 180ms | Confirmar ação | Mensagem acessível, sem confete, sem auto-scroll |
| Galeria | Fotos com reveal discreto, modal fade 160ms | Transição sem desorientação | Lazy load; reservar espaço; reduced sem transição; foco correto |
| Agenda | Dia selecionado muda borda/ícone, 120ms | Clareza | Status por texto, sem animação de datas; mês troca sem salto |
| FAQ e drawer | Accordion 160–220ms, drawer 220ms | Compreensão de abertura | Foco e estados semânticos; reduced instantâneo; sem scroll preso após fechar |
| Envio bem-sucedido | Ícone check; confete ilustrativo muito curto opcional após confirmação real | Celebrar envio, não reserva | Confete desabilitado por padrão ou se reduced; não cobrir protocolo/CTA |
| Footer: foguete | Pequeno trajeto se acionado por interação decorativa opcional, sem ação principal | Assinatura | V2; não criar botão sem propósito; estático no MVP |
| Admin | Fade/feedback 100–180ms, skeleton sem movimento se reduced | Produtividade | Nada de loops, confete ou parallax; salvamento sempre textual |

**Tokens de movimento:** instant 0; fast 120ms; base 180ms; medium 240ms; reveal 350ms; decorative 700–900ms; easing-out `cubic-bezier(.2,.75,.25,1)`; easing-in-out `.4,0,.2,1`. Movimento reduzido: deslocamentos e loops desligados, estados instantâneos, informação preservada. GSAP é a ferramenta principal de animação (D42), com limpeza por `useGSAP` e respeito a movimento reduzido; CSS e SVG para formas e transições simples; Lottie não é necessário no MVP. Pausar animações fora da viewport; evitar animações em largura/altura de múltiplos elementos, filtros pesados, listeners contínuos e dependência da rolagem. Se movimento automático durar mais de 5s, fornecer pausa quando aplicável ou evitar. Decoração não pode atrasar LCP ou CTA.

A C02-T01 materializa esses tokens no [CSS global](../../src/app/globals.css) e demonstra uma transição de cor de 120 ms na [prévia local](../../README.md#execução-local). A preferência de movimento reduzido zera a duração. As animações de produto da tabela permanecem planejadas.

## 18. Navbar (NAV-01)

Implementada em [`src/components/navbar/`](../../src/components/navbar/navbar.tsx) e aplicada às páginas públicas pelo [layout do grupo `(site)`](../../src/app/%28site%29/layout.tsx). Homologada e integrada (D45). Direção aprovada na [D42](../DECISOES.md).

| Item | Comportamento |
|---|---|
| Cenário | Faixa `surface.sky` em largura total, onda SVG com estrada tracejada, nuvens em movimento; conteúdo em `layout-fluid`. A onda se sobrepõe ao que vier abaixo, para receber a Hero |
| Logotipo | Assinatura tipográfica provisória em adesivo inclinado, até o original ser fornecido |
| Destinos | Os da [seção 9 dos fluxos](fluxos.md#9-sitemap-e-arquitetura-de-informação), em [`src/lib/site.ts`](../../src/lib/site.ts) |
| CTA | "Solicitar orçamento" ("Orçamento" no celular). Abre o WhatsApp confirmado (D44) com mensagem editável (D22), a partir de [`src/lib/site.ts`](../../src/lib/site.ts) |
| Ajuste de espaço | Entre 64rem e 80rem, respiros menores e CTA sem ícone para a barra caber em uma linha com as redes sociais |
| Redes sociais | Instagram e WhatsApp em botões redondos de 44 px, antes do CTA a partir de 64rem; abaixo, no menu lateral. Ícones SVG próprios (o Lucide não traz marcas), com giro e escala no hover e no foco, sem movimento quando reduzido |
| Largura | A partir de 64rem, links em linha; abaixo, CTA visível e menu em painel lateral |
| Menu móvel | Dialog do Radix no padrão Sheet do shadcn/ui: foco retido, Esc, clique fora, retorno do foco, fecha ao seguir link ou ao alargar a tela |
| Carrinho | SVG original e provisório que percorre o traçado da estrada (GSAP MotionPathPlugin), inclinando nas ondulações; rodas giram na proporção da distância, com suspensão leve. Travessia de 14 s, entrando e saindo de cena. Passa atrás dos elementos de navegação |
| Nuvens | Cinco, atrás da navegação, com tamanhos, alturas, opacidades e velocidades diferentes (48 a 95 s) |
| Sublinhado de giz | DrawSVGPlugin: escrito em 1 s no hover, no foco e na página ativa (também no menu móvel); apagado em 0,6 s. Interações rápidas continuam do ponto atual |
| Pausa | Botão no canto superior direito para carrinho, nuvens e a Hero. Eles também param com a faixa fora da viewport ou a aba oculta |
| Outros movimentos | Entrada com deslocamento, balanço do ícone do CTA, abertura e fechamento do menu; balão por menos de 5 s |
| Movimento reduzido | Sem animação: carrinho e nuvens parados, riscos instantâneos, botão de pausa oculto |
| Decorações | SVGs originais e provisórios: as ilustrações de `materiais/` seguem sem licença informada |

A barra não é fixa na rolagem. Sem JavaScript, os links aparecem a partir de 64rem, mas o menu móvel não abre.

Evidências: [320](evidencias/nav-01/navbar-320.png), [390](evidencias/nav-01/navbar-390.png), [768](evidencias/nav-01/navbar-768.png), [1024](evidencias/nav-01/navbar-1024.png), [1440 px](evidencias/nav-01/navbar-1440.png), menu em [320](evidencias/nav-01/menu-320.png) e [390](evidencias/nav-01/menu-390.png), [foco](evidencias/nav-01/foco-1280.png), [zoom de 200%](evidencias/nav-01/zoom200.png) e gravações em [desktop](evidencias/nav-01/navbar-desktop.webm), [celular](evidencias/nav-01/navbar-mobile.webm) e [carrinho de perto](evidencias/nav-01/carrinho-de-perto.webm).

## 19. Hero (HERO-01)

Implementada em [`src/components/hero/`](../../src/components/hero/hero.tsx), na página inicial. Aguarda homologação visual. Direção na [D46](../DECISOES.md).

| Item | Comportamento |
|---|---|
| Cenário | Folha de caderno em largura total, sob a borda ondulada da Navbar, do céu ao creme |
| Nome | Alfabeto próprio de um traço ([`glyphs.ts`](../../src/components/hero/glyphs.ts)), na ordem da escrita; seis cores da marca com sombra escura da mesma cor. Textura de cera por padrões SVG, sem filtros |
| Escrita | DrawSVGPlugin, traço a traço, com duração pelo comprimento (cerca de 7 s no total), giz acompanhando a ponta e pó de giz |
| Sequência | 0 s folha e bandeirolas; 0,5 s escrita; 1,5 s nuvens, balões, estrelas e rabiscos; 3 s colagens |
| Colagens | Quatro molduras com desenhos originais (brincar, criar, imaginar, celebrar), reservadas para as fotos da HERO-02. Nenhuma fotografia |
| Depois da abertura | Balanço de balões, nuvens e estrelas; camadas seguem o cursor; balões e recortes reagem a cursor e toque; botão "Escrever de novo" |
| Pausa | O botão da Navbar pausa também a abertura e os movimentos da Hero. Param ainda fora da viewport e com a aba oculta |
| Acessibilidade | H1 em texto ("Diversão Sem Fio Kids"); desenhos ocultos de leitores de tela; nada espera a animação |
| Movimento reduzido ou sem JavaScript | Composição final estática desde o início. Se o script não carregar, o conteúdo aparece após 6 s |

A abertura recomeça a cada visita à página inicial.

Evidências: gravações em [desktop](evidencias/hero-01/abertura-desktop.webm) e [celular](evidencias/hero-01/abertura-mobile.webm); durante a escrita em [1440](evidencias/hero-01/escrevendo-1440.png) e [390 px](evidencias/hero-01/escrevendo-390.png); composição final em [320](evidencias/hero-01/hero-320.png), [390](evidencias/hero-01/hero-390.png), [768](evidencias/hero-01/hero-768.png), [1024](evidencias/hero-01/hero-1024.png), [1440 px](evidencias/hero-01/hero-1440.png), [zoom de 200%](evidencias/hero-01/zoom200.png) e [movimento reduzido](evidencias/hero-01/movimento-reduzido.png).
