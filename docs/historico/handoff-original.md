> **Documento histórico, não vigente.** Handoff do design inicial. [Índice do histórico](../HISTORY.md) · [Acompanhamento](../ACOMPANHAMENTO.md)

# Diversão Sem Fio Kids — Pranchas conceituais e roteiro de montagem

**Status:** primeira proposta visual estática, para validação da proprietária. Não é um arquivo Figma nativo, protótipo conectado, site implementado ou design system concluído.

## 1. Acesso e estrutura do arquivo Figma

Arquivo indicado: https://www.figma.com/design/cSsQrJ8ye2JckTbLWBniql/Divers%C3%A3o-sem-fio-kids?node-id=0-1

A inspeção confirmou Page 1 vazia, sem componentes/variáveis/estilos locais. A tentativa de criação da estrutura falhou porque o plano Starter limita o arquivo a três páginas. Em seguida, a cota de chamadas da integração Figma foi atingida; não foi possível verificar se a tentativa deixou páginas ou variáveis parciais. Inspecionar o arquivo antes de criar novas estruturas. Não excluir material existente sem confirmação.

Organização adaptada para três páginas, usando seções e frames internos:

| Página | Seções propostas |
|---|---|
| 01 — Design System | Capa, decisões e pendências; referências; IA e wireframes; Foundations; Components; handoff |
| 02 — Site público | Desktop; Mobile; Tablet/320; estados; fluxos públicos |
| 03 — Painel administrativo | Desktop; Mobile; estados; fluxos admin; QA e critérios |

Importar os SVGs como referência visual (arrastar ou colar arquivo no canvas). Manter cada prancha como referência, reconstruir com frames de Auto Layout, componentes e instâncias. Dependendo do importador, o texto poderá virar contornos e alguns agrupamentos serão alterados. Não há variáveis, prototipagem, semântica ou responsividade nos SVGs. O texto funcional deve ser recriado em layers nativas. A família prevista é Baloo 2 + Nunito Sans; as prévias rasterizadas localmente utilizaram fallback tipográfico, pois não havia essas famílias instaladas no renderizador local. A presença de ambas no Figma foi verificada.

## 2. Inventário de pranchas

| Arquivo | Frame (px) | O que demonstra |
|---|---|---|
| 01_Home_Desktop.svg | 1440 × 3120 | Hero, valor, experiências, pacotes, história, galeria conceitual, contratação, FAQ e CTA |
| 02_Home_Mobile.svg | 390 × 3750 | CTA antes da colagem, reordenação mobile, cards, galeria, FAQ e rodapé |
| 03_Catalogo_Desktop.svg | 1440 × 1940 | 5 tradicionais, 2 temáticos e 8 avulsos, preços ocultos e seleção de comparação |
| 04_Agenda_Desktop.svg | 1440 × 1080 | Mês demonstrativo, data limitada, legenda textual e consulta sem reserva |
| 05_Orcamento_Mobile.svg | 390 × 1290 | Pacote/data contextualizados, campos de adulto, privacidade e canais alternativos |
| 06_Admin_Dashboard.svg | 1440 × 1000 | Navegação administrativa, dados fictícios explícitos, atalhos e listas |
| 07_Detalhe_Desktop.svg | 1440 × 1370 | Intermediário: fatos, valor sob consulta, atividades e gincanas do portfólio |
| 08_Comparacao_Desktop.svg | 1440 × 1190 | Mini x Essencial, matriz parcial de demonstração, não listado ≠ não oferece |
| 09_Admin_Evento_Conflito.svg | 1440 × 1000 | Conflito de recurso, confirmação desabilitada e alternativa de rascunho |
| 10_Admin_Autorizacao_Pendente.svg | 1440 × 950 | Origem, autorização pendente, evidência privada e publicação bloqueada |

Ilustrações vetoriais originais de materiais, sem pessoas, são marcadores conceituais. Não representam registros da empresa. A identidade textual provisória não é um redesenho do logo. Substituir somente por ativo aprovado. Nenhuma imagem de menor foi incorporada. Preços sob consulta, números de contato e área de atendimento não publicados. Agenda e dados admin são fictícios e estão rotulados.

## 3. Especificação para reconstrução nativa

| Elemento | Desktop | Mobile |
|---|---|---|
| Container | 1280, margem 80, 12 colunas, gap 24 | 350 em 390, margem 20, 4 colunas, gap 12–16 |
| Header | 92 de altura; navegação e CTA | 76; logo aprovado e menu drawer |
| Hero | Texto à esquerda, colagem orgânica à direita; display 64/70 | Texto e CTAs antes da colagem, display 40/44 |
| Card pacote | Grid 3 colunas, largura 416, gap 16–24; fatos na mesma ordem | 1 coluna, versão compacta; CTAs com alvo ≥44 |
| Agenda | Grade 790 + painel 458, gap 32; célula com número e status | Mês inteiro quando couber, lista alternativa a 320 |
| Formulário | Máximo 640–720, campos em pares apenas quando legíveis | 350, campos únicos, altura 48, texto 16 |
| Admin | Sidebar 248, área de trabalho flexível, tabela e cartões | Drawer; listas em cards rotulados; sem scroll lateral indevido |

Tokens prioritários: brand/coral #FD5757; action/primary #B82F40; action/hover #A72F43; canvas #FFFDF8; white #FFFFFF; sky #C6EBFE; mint #DDF4E7; sun #FFF0CA; lilac #E9DEF7; rose #FFE0E5; peach #FCE1D9; ink/default #24343D; ink/muted #53616D; border/control #78858C; border/subtle #E3DDD4; focus #4259A4. Ações primárias usam coral escuro, não coral do logo. Variáveis primitivas com aliases semânticos; espaçamentos 4/8/12/16/20/24/32/40/48/64/80/96; raios 8/12/16/24/32. Status com texto e ícone, além de cor. Configurar estilos conforme a seção 4 do prompt.

Componentes prioritários: Header/Drawer, Button (primary/secondary/tertiary/WhatsApp; default/hover/pressed/focus/loading/disabled), PackageCard (tipo e preço), ExperienceCard, FilterChip, ComparisonRow, CalendarDay (4 estados de disponibilidade + passado/seleção), CalendarMonth, Input/Select/Textarea, Accordion, AlbumCard/Lightbox, InlineAlert, AdminShell/NavItem, AdminTable/List, MediaConsent, Toolbar. Instâncias, propriedades de texto e visibilidade, variantes; usar hug/fill/fixed apenas quando coerente. Não criar cada card como desenho independente na reconstrução.

## 4. Mapa de conexão do protótipo (não implementado)

| Fluxo | Caminho principal | Estados/alternativas a montar |
|---|---|---|
| Público A | Home → Catálogo → Intermediário → Orçamento → Sucesso → WhatsApp opcional | Preço oculto/visível aprovado, formulário inválido, erro de rede e retry |
| Público B | Catálogo → selecionar Mini/Essencial → Comparação → Detalhe → Orçamento | Limite 2–3, limpar, voltar preserva seleção |
| Público C | Agenda → alterar mês → dia limitado → Orçamento | Indisponível, a consultar, falha, lista acessível; nunca reserva |
| Público D | Home → Galeria → filtro → Álbum → Lightbox → fechar → Contato | Vazio, retirada de mídia, foco retorna; nenhuma foto sem autorização |
| Admin A | Login/MFA → Dashboard → Lead → converter → Evento → confirmar | Conflito bloqueia confirmação, mantém rascunho; calendário agregado simulado |
| Admin B | Catálogo → editar preço/visibilidade → prévia → publicar | Erro e feedback; valor oculto no público |
| Admin C | Biblioteca → upload → autorização pendente → publicação bloqueada → aprovar → publicar → retirar | Validação simulada, evidência privada, confirmação destrutiva e sucesso |

Estados essenciais ainda não desenhados: sucesso e erro do orçamento, galeria completa/lightbox, agenda mobile, catálogo/detalhe/comparação mobile, detalhes de temáticas e avulsos, contato/privacidade/404, login/MFA/recuperação, lead/editores/configurações, admin mobile, 320/tablet, skeleton/vazios/erros e preço visível de referência. Fazer versões críticas antes do aceite. Nenhuma ação do SVG funciona, e o mapa não comprova conexão no Figma.

## 5. Revisão e critérios de aceite

- Revisão visual das pranchas renderizadas realizada em conjunto; verificar novamente a escala 1:1 e o texto após importação, inclusive acentos e fontes. Comparação ilustrativa não substitui a matriz integral do documento mestre.
- Não publicar ilustração como foto real; esconder galeria sem conteúdo autorizado e depoimentos sem evidência. Substituir logo provisório e confirmar fontes/licenças.
- Validar regras comerciais do portfólio, inclusive preços, piscina, pijama, atividade omitida, escultura de balões, algodão doce. Não presumir cumulatividade, guarda-vidas, pernoite ou preço final.
- Recriar os estados de focus-visible (3px + offset 2px), alvos de 44px preferenciais, estados por texto/ícone, contraste AA, fluxo por teclado, zoom 200%, reflow 320px, leitor de tela, foco em modal e calendário. SVGs não comprovam conformidade WCAG.
- Motion: 120/180/240/350ms nas transições e até 700–900ms em rabisco decorativo único. Sem autoplay, loop infinito ou movimento no admin; reduced motion estático. Nada depende de animação.
- Não expor dados privados no calendário; sem reserva instantânea. Dados do adulto mínimos; sem nomes ou diagnósticos de criança. Retirada de mídia e conflito devem ser testados na implementação posterior.
- Validar design com proprietária antes de construir frontend/backend. Sem alteração de infraestrutura, código de site ou publicação comercial nesta etapa.

**Fontes:** Diversao_Sem_Fio_Kids_Prompt_Design.md (seções 3–12); Diversao_Sem_Fio_Kids_Documento_Mestre.md (seções 5, 9–17, 24–26); portfólio PDF p. 1–3, 4–17, 18–25; capturas de Instagram. As decisões de layout são propostas para revisão, não afirmações sobre a operação.
