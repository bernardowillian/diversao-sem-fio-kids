# Design system — referência visual e implementação

> Diretriz vigente (D22): WhatsApp é o canal principal de contato, orçamento e negociação. CTAs de orçamento levam diretamente à conversa com mensagem contextualizada e editável, sem exigir cadastro, formulário ou gravação de lead; não enviar mensagens automaticamente. Formulário registrado permanece alternativa opcional para quem preferir retorno da equipe, com WhatsApp destacado antes e depois. O painel organiza leads de formulário e permite registro manual de contatos recebidos pelo WhatsApp, notas/status e conversão manual em evento; não é chat, CRM complexo, checkout nem negociação dentro do site. Clique no WhatsApp não prova envio ou contratação. Não incluir PII de crianças, telefone do responsável ou observações privadas em URLs/analytics. O número da empresa precisa ser validado. Disponibilidade é indicativa; confirmação humana.


> Extratos do [documento mestre vigente](../planejamento/documento-mestre.md), preservados para consulta temática. O documento mestre e as decisões posteriores são as referências normativas; hipóteses e pendências não são regras comerciais aprovadas. A estratégia aprovada em 28/11/2026 dispensa biblioteca avançada nativa no Figma; os componentes e tokens serão implementados em código quando autorizado. O conceito visual das 21 pranchas foi aprovado pelo solicitante. Logo original, fotos e licenças continuam pendentes.

## 15. Direção criativa — alternativas e recomendação

| Direção | Conceito | Força | Risco / mitigação |
|---|---|---|---|
| A. Álbum de brincadeiras | Scrapbook, polaroids, papel, aquarela suave, rabiscos do plugue, fotografia | Conecta o portfólio e Instagram, dá protagonismo aos registros, afetivo e confiável | Pode virar colagem caótica; grid firme, no máximo 2–3 elementos decorativos por bloco |
| B. Universo do faz de conta | Foguetes, abelhinhas, planetas e trajetórias, ilustrações próprias | Memorável e distintivo; funciona sem foto de menor | Pode parecer jogo/site infantil, demandar produção de ilustração; usar com moderação e CTA adulto |
| C. Festa em cores | Formas grandes e curvas, coral, blocos contrastantes, fotografia editorial | Leitura rápida, leveza técnica, ótima para catálogo | Menos artesanal; incluir contorno manual, molduras e textura pontual |

**Recomendação: A + disciplina estrutural de C**, com detalhes pontuais de B. Nome interno “Álbum de brincadeiras sem fio”. O plugue do logo pode iniciar uma linha pontilhada que conecta experiências, sem funcionar como cursor, navegação obrigatória ou mascote não aprovado. A colagem da hero e galeria tem leve inclinação; cards comerciais são alinhados para comparação. O espaço em branco é um componente da identidade, não falta de criatividade.

**Regra 70/20/10 [R]:** aproximadamente 70% áreas claras/neutras, 20% superfícies pastéis, 10% coral/acentos; não é requisito matemático. Usar uma cor pastel dominante por seção; dois tons complementares nos detalhes, não todas as cores simultaneamente. Decorar margens, nunca por trás de textos informativos. Admin predominantemente branco/creme, coral escuro nas ações, pastel só em estados/superfícies leves.

**Produção:** solicitar logo original, imagens sem marcas-d'água, direitos, ficha de cada ativo; ilustrações originais de abelha, nuvem, flor, foguete e rabiscos em SVG com textura leve (não transformar ícones operacionais em rabiscos ambíguos). Mascote opcional após aprovação, nunca personificar um serviço real sem autorização. Não usar imagens de IA de crianças fingindo ser clientes; referências ilustrativas rotuladas.

## 16. Fundamentos do design system (proposta a validar em Figma)

### 16.1 Paleta / tokens

| Token | HEX | Uso |
|---|---|---|
| brand.coral | #FD5757 | Cor amostrada do logo, ilustração, detalhes e superfícies de destaque; não texto branco pequeno |
| action.primary | #B82F40 | CTA com texto branco (contraste ~5,97:1) |
| action.hover | #A72F43 | Hover/pressed com branco (~6,71:1) |
| surface.canvas | #FFFDF8 | Creme base (contraste do texto #24343D ~12,65:1) |
| surface.white | #FFFFFF | Cards, formulários, painel |
| surface.sky | #C6EBFE | Azul-claro aproximado do logo e do PDF |
| surface.mint | #DDF4E7 | Verde pastel; atividade/natureza |
| surface.sun | #FFF0CA | Amarelo pastel; oficinas/agenda limitada |
| surface.lilac | #E9DEF7 | Lilás; festas temáticas |
| surface.rose | #FFE0E5 | Rosa suave; beleza ou erro com texto semântico |
| surface.peach | #FCE1D9 | Pêssego; alternância de seções |
| ink.default | #24343D | Texto e ícones |
| ink.muted | #53616D | Texto secundário sobre creme (~6,26:1) |
| border.control | #78858C | Contorno de inputs e estados necessários |
| border.subtle | #E3DDD4 | Separadores decorativos, não único limite de input |
| focus | #4259A4 | Anel 3px + offset 2px, verificar fundo; ~6,46:1 sobre creme |
| status.success | #21634D / #DDF4E7 | Disponível/sucesso (~6,15:1) |
| status.warning | #805410 / #FFF0CA | Limitada/atenção (~5,81:1) |
| status.danger | #963344 / #FFE0E5 | Indisponível/erro (~5,97:1) |
| status.unknown | #53616D / #F0F3F4 | A consultar, texto e ícone |
| disabled | #E7E7E7 / #606A73 | Inativo, sem depender só da cor |

**Decisão de acessibilidade:** branco sobre coral original tem aproximadamente 3,14:1; #24343D sobre coral 4,09:1. Não passa texto normal AA. Logo pode preservar sua composição original, mas CTA textual usa coral escuro. Validar todos os pares/estados e fundos de imagens, inclusive focus e disabled. Tokens pastéis são propostas baseadas no material, não paleta oficial certificada.

### 16.2 Tipografia e escala

- Títulos: **Baloo 2** peso 600–700 como candidato arredondado e expressivo, ou Fredoka como alternativa; testar acentos, algarismos e leitura em português. Usar Marykate/Handelson somente em títulos decorativos pontuais após licença web, nunca em texto longo. Não recriar logo por fonte.
- Corpo: **Nunito Sans** 400/600/700 como candidato de boa leitura; alternativa Atkinson Hyperlegible se testes de legibilidade apontarem necessidade. Admin usa corpo e títulos mais discretos. Confirmar licenças e disponibilidade de arquivos WOFF2, carregar só pesos necessários e subset latino/português, fallback sans-serif.

| Estilo | Desktop / mobile (px) | Entrelinha / peso |
|---|---|---|
| Display hero | 56–64 / 36–40 | 1,10–1,15 / 700 |
| H1 interno | 44–48 / 32–36 | 1,15 / 700 |
| H2 | 36 / 28 | 1,20 / 700 |
| H3 | 24 / 22 | 1,25 / 600 |
| Corpo destaque | 18 / 18 | 1,55 / 400–600 |
| Corpo | 16 / 16 | 1,55 / 400 |
| UI/rótulo | 14 / 14 | 1,45 / 600 |
| Auxiliar | 12–14 / 14 preferencial | 1,40 / 400–600 |

Não reduzir campos de formulário abaixo de 16px no celular; largura de linha ideal ~45–75 caracteres. Um H1 por página, hierarquia sem saltos arbitrários. Letras maiúsculas só para pequenas etiquetas.

### 16.3 Layout e espaçamento

Base 4px; escala 4/8/12/16/20/24/32/40/48/64/80/96. Margem mobile 16–20, tablet 32, desktop 48–80. Container máx. 1200–1280; fundo decorativo pode sangrar sem overflow. Grid 4 colunas mobile (gap 12–16), 8 tablet (gap 20–24), 12 desktop (gap 24). Breakpoints sugeridos 640, 768, 1024, 1280; validar por conteúdo, incluindo 320 e 390, tablet 768 e desktop 1440. Seções 48–64 mobile e 72–96 desktop; cards padding 16–24. Formulários 640–720 max. Admin largura flexível, sidebar 232–256 quando couber; drawer abaixo de 1024.

Raios 8 (inputs), 12 (botões), 16/24 (cards), 32 (containers), pill só chips. Moldura orgânica foto ilustrativa, não para textos/campos. Sombras: leve `0 4px 16px rgba(36,52,61,.08)`, elevada `0 8px 24px rgba(36,52,61,.12)`; evitar sombra forte. Bordas controles 1–2px com contraste. Foco 3px e offset; não remover outline.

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
