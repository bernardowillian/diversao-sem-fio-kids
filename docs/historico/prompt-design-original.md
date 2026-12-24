> **Documento histórico, não vigente.** Briefing de design original. [Índice do histórico](../HISTORY.md) · [Acompanhamento](../ACOMPANHAMENTO.md)

# PROMPT INDEPENDENTE — UX/UI DESIGN NO FIGMA
## Diversão Sem Fio Kids | Vitrine digital e painel administrativo

Copie integralmente este prompt para o próximo chat especializado em UX/UI. Anexe também as referências originais (PDF, quatro capturas do Instagram e logo vetorial/fotos autorizadas quando disponíveis). O documento mestre é complementar, mas este briefing é autossuficiente para iniciar o design. As decisões abaixo são propostas de planejamento, não aprovações comerciais definitivas.

---

## 1. Papel, missão e limites

Atue como equipe sênior de UX/UI, direção de arte, design systems, acessibilidade, design de produto e prototipação Figma. Crie um design de alta fidelidade original, responsivo e consistente para a Diversão Sem Fio Kids, uma empresa de recreação e entretenimento infantil para festas e eventos. O produto inclui site público e painel administrativo privado. Não programe nem implemente backend. Não invente serviços, avaliações, qualificações, cidades, políticas ou dados. Não trate o site como loja virtual nem transforme o contato em reserva automática.

Trabalhe em etapas: inventário das referências e pendências → moodboard e wireframes → fundamentos/tokens e componentes → design desktop/mobile → fluxos e protótipo → revisão de acessibilidade, consistência e handoff. Use decisões já propostas abaixo para não repetir toda a análise de negócio. Se houver pendência comercial, avance com placeholder claramente marcado em anotação de design, não como afirmação publicável. Não use fotos geradas ou de banco como se fossem registros da empresa. Não publique ou exporte imagens de menores sem autorização. Se o projeto Figma não puder ser acessado/editado, explique o bloqueio e entregue especificações verificáveis, sem afirmar que criou frames inexistentes.

## 2. Negócio, público e posicionamento

A empresa nasceu na faculdade, da amizade e do desejo de proporcionar alegria de forma criativa e acolhedora. “Sem Fio” significa oferecer brincadeiras e interações além das telas, incentivando criatividade, autocuidado, paciência e convivência; não é uma proibição absoluta de telas (pijama inclui cinema e vários pacotes incluem karaokê). A mensagem confirmada no portfólio é **“Diversão para as crianças. Tranquilidade para os pais.”**

Contratantes são adultos: responsáveis por aniversários pequenos em casa, festas maiores em salão, familiares, organizadores de escolas e empresas. Hipóteses de necessidades: compreender pacote, duração, equipe e quantidade de crianças; visualizar registros; confirmar adequação ao espaço e data; solicitar orçamento sem cadastro. Proprietária não precisa ter conhecimento técnico; painel deve ser simples, com textos e ações explícitas. Crianças são beneficiárias, não usuárias de contas ou formulários.

Objetivo do público: entender a oferta em segundos, descobrir experiências, comparar pacotes, consultar data indicativa, enviar detalhes e conversar com equipe. Objetivo admin: atualizar catálogo, preços, galeria e conteúdo, administrar agenda e leads. Tom afetivo, direto, organizado, profissional, sem linguagem excessivamente infantilizada. CTA principal “Solicitar orçamento”; secundários “Conhecer pacotes”, “Consultar agenda”, “Ver galeria”.

## 3. Fontes e direção artística

- Portfólio `Colorful Cute Illustrative Portfolio Presentation.pdf`, 25 páginas. P.1: aquarela suave, giz, abelha, foguete, nuvens, flores, borboleta, rabiscos, lettering multicolorido. P.2–3: proposta e história; p.4–13: cinco pacotes e colagens; p.14–17: piscina/pijama; p.18–24: avulsos; p.25: preços.
- Instagram `https://www.instagram.com/diversaosemfio.kids/`; capturas `instagram-1.png`, `intagram-2.png`, `intagram-3.png`, `intagram-4.png`. Logo coral #FD5757 amostrado na captura, letras brancas, kids multicolorido (azul, verde, rosa/amarelo), plugue. Feed mistura atividades, oficinas, festas e materiais. Não presumir que cada foto está autorizada ou é registro próprio. Captura de bio indica `https://wa.me/5534988300328`, validar antes da publicação; número real não deve aparecer em mock público não aprovado.
- Arquivo Figma `https://www.figma.com/design/cSsQrJ8ye2JckTbLWBniql/Divers%C3%A3o-sem-fio-kids?node-id=0-1`. A consulta anterior mostrou uma página única Page 1 sem frames. Reinspecione antes de modificar; preserve material existente se houver mudanças. Use arquivo indicado, não crie outro sem necessidade/consentimento. Não redesenhe logo original; solicite vetor/PNG transparente aprovado.

**Direção escolhida para explorar: Álbum de brincadeiras sem fio.** Scrapbook afetivo + disciplina editorial. Fotografias autorizadas em molduras orgânicas/Polaroid, aquarela discreta, rabiscos de giz e linha pontilhada do plugue conectando experiências. Alternativas de moodboard secundárias: Universo do faz de conta (foguete, abelha, imaginação, ilustração) e Festa em cores (blocos arredondados, fotografia, contraste). Recomende a primeira com estrutura da terceira e detalhes da segunda. Não crie mascote definitivo sem aprovação. Não faça interface de jogo, template corporativo colorido, excesso de estrelas ou decoração sobre texto. Aproximadamente 70% base clara, 20% pastéis, 10% coral/acentos; uma cor pastel dominante por seção. Comercial e admin com grid firme; colagem mais livre na hero/galeria. Sem autoplay e sem fundo de textura pesada em toda página.

Hero preferida: desktop texto à esquerda, foto principal e 1–2 pequenas à direita, rabiscos atrás; mobile H1, subtítulo, CTAs e colagem compacta. Alternativa caso falte foto: ilustração rotulada + materiais sem pessoas identificáveis. Não cobrir rostos com texto nem inserir fotos decorativas como evidência de evento. Peça consentimento específico e inventário de ativos. Use componentes de imagem placeholder com nota interna “Substituir por foto real autorizada”.

## 4. Design system: fundações obrigatórias

### 4.1 Cores e semântica

Use variáveis de primitivas + semânticas, sem tratar todas as cores como oficiais. Teste contraste de todos os estados, fundos e foco.

| Variável | HEX / par | Uso |
|---|---|---|
| brand/coral | #FD5757 | Logo, decoração, superfície não textual |
| action/primary | #B82F40 + #FFFFFF | CTA; branco ~5,97:1 |
| action/hover | #A72F43 + #FFFFFF | Hover/pressed |
| surface/canvas | #FFFDF8 | Creme base |
| surface/white | #FFFFFF | Cards, admin, formulários |
| surface/sky | #C6EBFE | Azul claro |
| surface/mint | #DDF4E7 | Verde pastel |
| surface/sun | #FFF0CA | Amarelo pastel |
| surface/lilac | #E9DEF7 | Lilás |
| surface/rose | #FFE0E5 | Rosa |
| surface/peach | #FCE1D9 | Pêssego |
| ink/default | #24343D | Texto principal |
| ink/muted | #53616D | Texto secundário |
| border/control | #78858C | Inputs e contorno funcional |
| border/subtle | #E3DDD4 | Separadores decorativos |
| focus | #4259A4 | Anel 3px + offset 2px |
| status/success | #21634D sobre #DDF4E7 | Disponível, sucesso |
| status/warning | #805410 sobre #FFF0CA | Limitada, atenção |
| status/danger | #963344 sobre #FFE0E5 | Indisponível, erro |
| status/unknown | #53616D sobre #F0F3F4 | A consultar |
| disabled | #606A73 sobre #E7E7E7 | Inativo |

Branco sobre coral original tem só ~3,14:1; #24343D sobre coral ~4,09:1; não usar para texto normal AA. Não alterar logo original por isso; usar coral escuro em CTAs. Estados nunca dependem exclusivamente de cor.

### 4.2 Tipografia, grid e espaçamento

Candidatos: títulos Baloo 2 (600–700), alternativa Fredoka; corpo Nunito Sans (400/600/700), alternativa Atkinson Hyperlegible. Portfólio incorpora Marykate e Handelson, mas licença web e adequação pendentes; reservar para títulos decorativos se autorizadas. Logo como ativo, não fonte recriada. Testar português e acentuação.

| Estilo | Desktop / mobile px | Line-height / peso |
|---|---|---|
| Display hero | 56–64 / 36–40 | 1,10–1,15 / 700 |
| H1 interno | 44–48 / 32–36 | 1,15 / 700 |
| H2 | 36 / 28 | 1,20 / 700 |
| H3 | 24 / 22 | 1,25 / 600 |
| Corpo destaque | 18 / 18 | 1,55 / 400–600 |
| Corpo | 16 / 16 | 1,55 / 400 |
| Rótulo UI | 14 / 14 | 1,45 / 600 |
| Auxiliar | 12–14 / 14 preferencial | 1,40 / 400–600 |

Base 4px, tokens 4/8/12/16/20/24/32/40/48/64/80/96. Desktop frame 1440, grid 12 colunas, gap 24, max container 1200–1280, margem 48–80. Mobile 390, 4 colunas, gap 12–16, margem 16–20; testar 320. Tablet 768/1024, 8 colunas, gap 20–24; breakpoints por conteúdo sugeridos 640,768,1024,1280. Seção 48–64px mobile, 72–96 desktop. Cards padding 16–24. Form max 640–720. Admin sidebar 232–256 desktop, drawer no mobile. Inputs 16px no celular; altura alvo de ação 44–56. Raios 8 inputs, 12 botão, 16/24 cards, 32 container. Sombra leve 0 4px 16px rgba(36,52,61,.08), elevada 0 8px 24px rgba(36,52,61,.12). Borda de controle visível e foco de 3px. Ícones operacionais traço arredondado 1,75–2px (ex. Lucide); ilustração manual separada.

### 4.3 Componentes e variantes Figma

Crie componentes reais reutilizáveis, com Auto Layout, constraints, propriedades de texto, instâncias de ícones e booleans. Não desenhe cada card do zero. Nomear por semântica: `Button/Primary`, `PackageCard`, `Calendar/Day`, `Admin/Table` etc. Variantes apenas combinatórias úteis, evitando explosão.

- Botões primário/secundário/terciário/WhatsApp; tamanhos 44/48/56, default/hover/pressed/focus/disabled/loading; ícones opcionais. Links com sublinhado quando em texto.
- Header desktop, sticky compacto, drawer mobile fechado/aberto; footer e CTA flutuante sem sobrepor conteúdo; logo original.
- PackageCard: tradicional/temática/avulso, preço visível/oculto, selecionado/não, foto/fallback, fatos, condições, CTA. ExperienceCard; AlbumCard, PhotoFrame orgânico/Polaroid, Lightbox.
- Chips/filtros e seleção de comparação 2–3; tabela comparativa com “listado/não listado”, scroll acessível ou cards comparativos mobile.
- Input, Select, Date, Textarea, Radio, Checkbox com label, ajuda, erro, obrigatório/opcional, focus, filled, disabled, loading; não usar placeholder como label.
- CalendarDay: passado, fora do mês, hoje, disponível, limitada, indisponível, a consultar, selecionado, foco. CalendarMonth: legenda textual, navegação, data selecionada, alternativa lista. Status label + ícone, não apenas cor.
- Accordion FAQ, Modal/Dialog, Toast/InlineAlert, Loading/Skeleton, Empty/Error, NotFound. Focus management anotado.
- Admin shell/sidebar, topbar, stat card, list/table (busca/filtro/paginação), form group, toolbar (salvar/prévia/publicar), status badge, consent card, mídia pendente/aprovada/retirada, conflitos de agenda, confirmação destrutiva, recuperação de sessão.

## 5. Catálogo de referência — usar fielmente, não inventar cumulatividade

Preços do portfólio, pendentes de confirmação. Use visualmente preço habilitado em frames de demonstração identificados internamente como “referência”; desenhe variante oculto “Consulte o valor”, inicial de produção. Não usar selos “mais vendido”, desconto ou disponibilidade garantida.

| Pacote | Capacidade | Tutoras | Duração | Valor do PDF |
|---|---|---|---|---|
| Mini | até 8 | 2 | 3h | R$ 500 |
| Essencial | até 12 | 3 | 3h | R$ 850 |
| Intermediário | até 20 | 4 | 3h | R$ 1.000 |
| Premium | até 30 | 5 | 3h | R$ 1.350 |
| Completo | até 40 | 6 | 3h | R$ 1.750 |
| Festa na Piscina | 15–30 | 4 | 3h | R$ 950 |
| Festa do Pijama | até 15 | 2 | 4h | R$ 700 |

Indicações: Mini festa intimista/casa/apartamento; Essencial aniversário pequeno/casa/chá de bebê/família; Intermediário aniversário tradicional/salão/condomínio/escola; Premium festa maior/buffet/salão; Completo grande aniversário/confraternização/oficinas. Piscina requer piscina no local; supervisão e segurança devem ser validadas, não prometer guarda-vidas. Pijama não inclui colchões ou itens para dormir e não anunciar pernoite.

**Tradicionais:** todos listam pintura criativa, Bobbie Goods (grafia do PDF, validar), tatuagem temporária, bolinha de sabão 1/criança, kit de profissões e blocos de montar; gincanas comuns corrida do saco, coelhinho sai da toca, telefone sem fio, não toque na cor. Mini lista bambolês e corda de pular; Essencial/Intermediário/Premium listam pulseira 1/criança, espaço musical/karaokê e piscina de bolinhas com túnel (Completo também lista espaço musical e piscina de bolinhas, mas fábrica de pulseiras em vez de pulseira individual). Intermediário/Premium/Completo incluem mini salão kids, cabelos malucos (Completo com spray), jogo das perguntas e estátua maluca. Premium/Completo listam mini gol; caça ao tesouro somente escrito no Premium (imagem no Completo, confirmar). Completo lista fábrica de slime como lembrancinha, peteca, corda gigante, dança das cadeiras e cobra-cega. Não assumir que atividade omitida está incluída; pintura criativa não é sinônimo de pintura facial. Bambolês e corda aparecem nas colagens de outros, mas não na lista textual deles (corda gigante do Completo é distinta).

**Piscina:** guerra de bexiga d’água, pistola de água, boias, basquete, pescaria, vôlei na água, golzinho flutuante, oficina de bolhas gigantes, lança-água, foguete de água, mini tenda para bebês, mini escorrega inflável, pistola de bolhas e splash pad; gincanas Marco Polo, desafio do tubarão, caça ao tesouro do mar, não toque na cor, cascata de bolhas, jogo da esponja. Condição visível: piscina no local. Não inventar protocolos.

**Pijama:** Bobbie Goods com canetinhas, tatuagens temporárias, fábrica de pulseiras da amizade, karaokê, cinema (projetor incluso), tela de cinema, baldes para pipoca, luzes ambiente, fotos Polaroid. Condição visível: sem colchões/itens para dormir; não afirmar pipoca inclusa nem pernoite.

**Avulsos:** Pintura facial R$350 (produtos específicos para pintura infantil), Escultura de balões R$350 (“até 5 esculturas em cores variadas” — interpretação pendente), Tererê R$350, Fotos Polaroid R$350, Fábrica de pulseiras R$200, Cabelo maluco R$280, Oficina/Fábrica de slime R$650. Todos os sete com 3h no PDF. Algodão doce R$500, duração/quantidade não informadas, mostrar sob consulta até validar. Não inventar capacidade/equipe para avulsos. Não somar preços automaticamente nem oferecer checkout.

## 6. Sitemap público e telas obrigatórias

Menu Início, Quem somos, Experiências, Pacotes, Galeria, Agenda, Contato + CTA orçamento. Quem somos e Experiências são âncoras na home inicialmente. FAQ na home; privacidade/contato no rodapé. Desktop 1440 e mobile 390 para cada template principal, mais frames 320/768 para casos críticos (calendário, comparação, formulário, admin). Use nomes claros de rota e frame.

### Home `/`

Sequência: header → hero → faixa de valor factual → experiências (arte/oficinas, gincanas/brincadeiras, música/imaginação, beleza divertida, espaços/temáticas) → amostras Mini/Intermediário/Completo com “Ver todos os pacotes” → história/equipe autorizada → teaser galeria (4–6 fotos) → três passos de contratação → teaser agenda → confiança/depoimentos* → FAQ → CTA final e footer. *Se não houver depoimento real, omitir e usar explicação do processo e equipe. Não inventar contagens ou depoimentos.

H1 “Diversão para as crianças. Tranquilidade para os pais.” Apoio sugerido “Recreação infantil, brincadeiras e oficinas para transformar sua festa em momentos de imaginação e alegria.” CTA primário orçamento, secundário pacotes. Faixa de valor factual: atividades criativas, pacotes por tamanho da festa, tutoras conforme pacote. Conteúdo de história usa origem na faculdade/amizade e significado Sem Fio. CTA final “Vamos planejar a diversão da sua festa?”. Mobile: H1/CTAs antes da colagem, cards empilhados, mosaico 2 colunas, sem carrossel obrigatório, menu drawer, footer em grupos.

### Catálogo `/pacotes`

H1, intro, filtros tradicionais/temáticas/avulsos, quantidade opcional, cards com capacidade, tutoras, duração, preço condicional, indicação curta, detalhe e orçamento. Grid desktop 3–4 colunas; mobile 1. Comparação selecionável de 2–3 tradicionais (mobile 2 por vez), barra discreta com contador, limpar e abrir. Frame comparação: fatos e matriz de atividades/gincanas, “não listado” em vez de “não oferece”, legendas, CTA por pacote, scroll/alternativa de cards no mobile. Estados filtro vazio e preço oculto.

### Detalhe `/pacotes/[slug]` e `/servicos/[slug]`

Breadcrumb, H1, foto ou ilustração aprovada, fatos, condição visível (piscina/pijama), preço visível/oculto, botão orçamento contextualizado, listas de atividades agrupadas e gincanas, fotos, relacionados. Desktop duas colunas com resumo; mobile H1, foto leve, fatos, condição e CTA antes de listas. Avulso omite campos desconhecidos, mostra “consulte” apenas quando útil; algodão doce pendente. Desenhar templates tradicional, piscina, pijama e avulso em exemplos reais, incluindo preço oculto. Evitar duplicar sete layouts idênticos; mostrar instâncias e conteúdo.

### Galeria `/galeria` e `/galeria/[album]`

H1 “Memórias de muita diversão”, categorias, álbuns, mosaico em ordem de leitura, fotos com alt/caption sem PII, botão ampliar, lightbox com fechar/anterior/próxima/legenda. Mobile 2 colunas/1 quando necessário, modal tela cheia, controles grandes. Estados vazio/carregamento/erro e imagem retirada. Vídeos V2 sob demanda, sem autoplay. Integração Instagram é link + curadoria manual no MVP, não embed automático. CTA conhecer pacotes.

### Agenda `/agenda`

Calendário público mês, anterior/próximo, 7 colunas, legenda textual e ícones: disponível, limitada, indisponível e a consultar. Dias passados não consultáveis. Selecionar dia abre painel com data, estado, “Disponibilidade indicativa. Confirme horário e equipe com a gente.” e CTA “Consultar esta data”. Se indisponível, oferecer outra data/contato; desconhecida continua com consulta. Exibir última atualização quando real. Não mostrar nomes, endereços, títulos ou horários de eventos privados. Não tratar clique como reserva. Agenda sem pacote é indicativa; se pacote selecionado, pode contextualizar. Próximos eventos públicos só quando aprovados, módulo condicional. Mobile mês inteiro em 390/320, alternativa lista acessível; foco visível, sem depender de vermelho/verde. Protótipo inclui mês normal, data limitada, indisponível, sem dados e falha de carregamento.

### Orçamento `/orcamento`

Sem login, formulário curto. Obrigatórios propostos: nome do responsável adulto, telefone/WhatsApp, cidade, tipo de evento, quantidade aproximada (opção a definir se aprovada). Opcionais: data/a definir, horário aproximado, faixa etária agregada, pacote, observações. Se piscina, campo condicional “O local tem piscina?” sim/não/a definir. Contexto pré-preenchido com pacote/data escolhidos, editar sem perder dados. Não pedir nome de criança, nascimento, endereço exato, foto, documento ou diagnóstico. Aviso “Não informe nomes, dados de saúde ou outros dados pessoais de crianças.” Link privacidade e finalidade de contato. Sem checkbox de marketing pré-marcado. Mobile uma coluna, desktop max 640–720.

Estados inicial, preenchido, erro por campo, enviando, erro de rede com retry, sucesso com protocolo fictício rotulado como protótipo. Copy sucesso “Recebemos sua solicitação! Protocolo [ID]. A equipe vai confirmar disponibilidade e condições. Isso ainda não é uma reserva. Se preferir, continue pelo WhatsApp.” Link direto alternativo e copiar mensagem; usuário revisa e envia, não simular envio automático. Não prometer prazo de retorno. Exemplo mensagem “Olá! Gostaria de saber mais sobre [pacote/experiência]. Minha festa será em [data ou a definir], em [cidade], para cerca de [quantidade] crianças. Podemos conversar sobre disponibilidade e orçamento?”.

### Institucional, FAQ, contato, privacidade e 404

FAQ accordion: duração, quantidades, o que inclui, piscina, pijama, contratação. Respostas de idade, cidade, deslocamento, materiais, pagamento, cancelamento, hora extra e segurança pendentes; não publicar resposta inventada. Contato `/contato`: canais reais aprovados, cidade/horários somente confirmados, WhatsApp/Instagram, privacidade. `/privacidade` e `/direitos-e-imagem`: texto legível e navegação, finalidade, direitos, canal retirada de mídia; conteúdo jurídico placeholder interno para revisão. 404: “Ops! Esse caminho saiu da brincadeira.” + links home/pacotes/contato, sem impedir navegação. Header e footer consistentes. Estados offline/erro com alternativa contato.

## 7. Administração — telas e fluxos privados

Mesma marca em versão produtiva: branco/creme, coral escuro em ação, pastéis leves para estados, sem rabiscos excessivos. Sidebar “Visão geral”, “Agenda”, “Catálogo”, “Galeria”, “Orçamentos”, “Conteúdo”, “Configurações”, sair. Desktop tabelas, mobile cards rotulados/drawer. Uma proprietária no MVP, sem autoinscrição. Dados de protótipo fictícios, claramente marcados em anotação (adulto “Responsável de exemplo”, não nomes reais, telefones mascarados, sem endereços residenciais).

| Tela / rota | Conteúdo e interação |
|---|---|
| `/admin/login`, recuperar, MFA | Login, recuperação, verificação, erro genérico, sessão expirada, sem cadastro público |
| `/admin` dashboard | Próximos eventos, novos leads, agenda, atalhos criar evento/foto/pacote, estado vazio; indicadores reais do protótipo, não métricas inventadas da empresa |
| `/admin/agenda` | Mês/semana/lista, filtro de status, disponibilidade, botão novo evento/bloqueio. Dados particulares só aqui |
| `/admin/eventos/[id]` | Data, início/fim, pacote, quantidade, tutoras/recursos, buffers, responsável/contato, local privado, observações, status, checar conflito, salvar/confirmar/cancelar. Mostrar conflito sem sobrescrever, cancelar com confirmação, histórico |
| `/admin/catalogo` | Lista de tradicionais/temáticas/avulsos, busca, filtros, status, ordenar, duplicar como rascunho |
| `/admin/catalogo/[id]` e atividades | Nome, descrição, capacidade, tutoras, duração, preço e exibição, atividades/gincanas vinculadas independentemente, condições, fotos, rascunho/prévia/publicar; preço global também nas configurações |
| `/admin/galeria` | Biblioteca, álbuns, filtros, upload com progresso, miniaturas, legenda, origem, autorização e publicação |
| `/admin/galeria/[id]` | Autorização pendente/válida/retirada, escopo, data, evidência privada, direitos; publicação bloqueada sem autorização necessária; retirar mídia com confirmação e feedback |
| `/admin/orcamentos` | Lista, filtros novo/em atendimento/proposta enviada/convertido/encerrado, busca, pendências |
| `/admin/orcamentos/[id]` | Dados do adulto, pedido, pacote/data, notas, histórico, abrir WhatsApp, alterar status, converter manualmente em evento; não confirmar automaticamente |
| `/admin/conteudo` | Abas hero, história, equipe, FAQ, depoimentos, contato/redes; editor estruturado, prévia, rascunho/publicar; depoimento real autorizado apenas |
| `/admin/configuracoes` | Dados empresa, contatos, preço global, horários, fuso, capacidade/recursos/buffers, conta e segurança; avisar efeito na agenda |

Agenda privada deve considerar múltiplos horários/equipes e conflitos por recurso. Evento rascunho/pendente → confirmado → realizado/cancelado; confirmado ocupa recursos, bloqueio manual também, pedido de orçamento não bloqueia. Se conflito, explicar e orientar resolver. Publicar agenda agregada sem PII. Se desconhecida/desatualizada, mostrar “a consultar”. Lead novo → em atendimento → proposta enviada → convertido/encerrado. Conversão manual inicia evento e revalida disponibilidade. Conteúdo rascunho → prévia → publicado/inativo. Autorizações de mídia privadas e revogáveis; nenhum botão que publique sem validação. Desenhar estados de carregamento, vazio, sem resultados, erro, salvando, sucesso, confirmação destrutiva, acesso negado e edição não salva.

## 8. Movimento e microinterações (anotar, não implementar)

Motion tokens 0/120/180/240/350/700–900ms; easing-out cubic-bezier(.2,.75,.25,1), ease-in-out (.4,0,.2,1). Hero traço do plugue revela 700–900ms uma vez, nuvem/balão deslocamento suave 6–8px até dois ciclos, colagem entrada 200–350ms sem atraso de H1. Abelha segue trajeto pontilhado curto ao entrar na seção; rabiscos revelam uma vez, estrelas sem flashes. Cards hover elevação 2px/160–200ms, seleção check e borda; botões press scale .98/120ms; filtro/comparação check e contador; galeria fade 160ms; data selecionada 120ms sem transição de layout; drawer/accordion 160–240ms. Confete opcional discreto só após sucesso real do formulário, não como reserva; preferir check estático. Admin somente feedback 100–180ms. Foguete/mascote e parallax elaborados fora do MVP.

Para cada anotação descreva trigger, duração, propriedades, finalidade, versão mobile e reduced motion. Em movimento reduzido, sem deslocamento, loop, brilho animado ou confete; feedback estático. Sem scroll-jacking, animação de texto essencial, autoplay, loop infinito, movimento que atrapalhe leitura/foco. SVG/CSS leve; fotos e layouts com dimensões reservadas. Protótipo Figma simula parte do comportamento; não afirmar que implementa lógica real, acessibilidade do navegador ou responsividade automática quando é só frame.

## 9. Acessibilidade e estados

Alvo WCAG 2.2 AA: texto normal 4,5:1, grande 3:1, componentes relevantes 3:1; foco visível e não encoberto, teclado, ordem semântica, leitura em zoom 200% e reflow 320px. Alvos preferenciais 44×44px (mínimo WCAG aplicável 24 com exceções). Não depender só de cor, hover, gestos ou decoração; botões com nome, ícones com rótulo quando necessário, imagens decorativas ignoradas por leitor, alt text de atividade sem identificação de criança. Modal com foco preso, Esc e retorno. Calendário com rótulo de data/status e lista alternativa; tabela com cabeçalhos, rolagem sinalizada. Mensagens de erro associadas ao campo, resumo de erro e status anunciado; não depender só de toast temporário. Não desenhar texto funcional dentro de foto. CTA flutuante não encobre ação/foco. Design visual não equivale à conformidade: anote requisitos de implementação e teste.

Estados a documentar para todos os componentes relevantes: default, hover, focus-visible, pressed/selected, disabled, loading, success, error, empty, no results, sem autorização/sem acesso, sem dados. Criar versão estática reduced-motion e contrast check no Figma. Não publicar conteúdo real de menores nos exemplos sem direito; usar placeholder/ilustração ou foto autorizada.

## 10. Organização do arquivo Figma e protótipo

Proposta de páginas (preservar arquivo existente):

1. `00 — Capa e decisões`: escopo, status, fonte, legenda C/R/H/V, links, fluxo de revisão e pendências.
2. `01 — Referências e direção`: moodboard scrapbook + alternativas, amostras do portfólio e logo autorizadas, justificativa, inventário/pendências de mídia.
3. `02 — IA e fluxos`: sitemap, jornada, wireframes de baixa fidelidade, caminhos públicos/admin.
4. `03 — Foundations`: variáveis de cor primitiva/semântica (modo público/admin quando necessário), estilos tipográficos, spacing/radius/elevation, grids e motion, exemplos contraste.
5. `04 — Components`: componentes e variantes, Auto Layout, propriedades e documentação de uso/estados.
6. `05 — Público Desktop`: 1440, frames nomeados `Public/Home/Desktop`, `Public/Catalog/Desktop`, `Public/PackageDetail/Desktop` etc., conteúdo e variantes.
7. `06 — Público Mobile`: 390, 320/768 casos críticos, notas de reflow.
8. `07 — Admin Desktop`: 1440, todas telas/módulos e estados.
9. `08 — Admin Mobile`: 390, dashboard, agenda/evento, lead, editor catálogo, mídia, conteúdo/configurações e autenticação; tablet crítico.
10. `09 — Protótipos e edge cases`: fluxos conectados, frames de erro/conflito e reduced motion, observações.
11. `10 — Handoff`: specs, tokens, comportamento responsivo, assets, conteúdo pendente, acessibilidade, critérios de aceitação, decisões e revisões.

Use frames (não grupos soltos), Auto Layout com hug/fill/fixed coerentes, constraints em elementos decorativos, nomes de camada legíveis, componentes/instâncias, variantes, variables e styles; organize por seção, sem layers duplicadas sem necessidade. Forneça escala e regras de reflow, não apenas duas imagens fixas. Prepare componentes e ilustrações exportáveis (SVG/PNG/WebP quando apropriado), sem exportar texto funcional como imagem; não compartilhar arquivos de fontes, apenas indicar famílias/licenças. Acesso de revisão e ownership devem ser respeitados.

**Protótipo navegável: pelo menos estes fluxos**:
- Público A: Home → Pacotes → Intermediário → orçamento pré-preenchido → sucesso → opção WhatsApp. Variante preço oculto e erro/retry.
- Público B: Home → catálogo → selecionar Mini/Essencial → comparação → detalhe → orçamento.
- Público C: Agenda → mudar mês → data limitada → orçamento com data → sucesso. Variante indisponível/sem dados e alternativa contato.
- Público D: Home → galeria → filtro → álbum → lightbox → fechar → contato; modal e retorno anotados.
- Admin A: login/MFA simulado → dashboard → lead → atualizar status → converter → evento → conflito ou confirmar → agenda agregada atualizada (simulação).
- Admin B: catálogo → editar preço/visibilidade → prévia → publicar → feedback; mostrar público com preço oculto.
- Admin C: galeria → upload → autorização pendente → publicar bloqueado → aprovar autorização (simulada) → publicar → retirar → sucesso. Não usar dado real sensível.

Sete fluxos com starting points, botões de voltar/fechar e interação explícita; variantes desktop/mobile de pelo menos jornadas principais. Links externos de WhatsApp/Instagram podem ser representados por frame de transição sem disparar mensagem real. Conectar menus, filtros e ações essenciais. Não criar links mortos ou botões sem destino; quando fluxo está fora do MVP, anotar como tal. Simular estados com frames/variantes, não prometer backend.

## 11. Priorização e pendências

MVP: home, catálogo com 15 itens aprovados, comparação simples, galeria de fotos, agenda indicativa, formulário registrado + WhatsApp, FAQ/contato/privacidade, painel auth/MFA/dashboard/agenda/catálogo/galeria/conteúdo/leads/configurações. Depoimentos e eventos públicos condicionais. V2: recomendador determinístico por tipo/quantidade/atividade (Mini 1–8, Essencial 9–12, Intermediário 13–20, Premium 21–30, Completo 31–40, acima de 40 contato; piscina 15–30 e piscina no local; pijama até 15), vídeos, campanhas, personalização consultiva, perfis adicionais. Futuro: mascote aprovado, calendário externo, relatórios avançados. Não criar checkout, pagamento, login cliente/criança, IA, jogo, CRM complexo ou feed social automático.

Pendências críticas para validação: preços/vigência/visibilidade, atividades divergentes (caça ao tesouro, bambolê/corda, pulseira, pintura), cinco esculturas, algodão doce, faixa etária, segurança piscina, materiais/alergias/comida, pijama/pipoca/fotos, cidade/região/contato, deslocamento, condições/pagamento/cancelamento, capacidade simultânea, horários/buffers, regra de confirmação, autorização das fotos e vídeos, equipe, depoimentos, logo original/licenças, política LGPD/retirada. Se faltar dado, não preencher com ficção. A proprietária deve validar conceito artístico, fotos, copy, formulário e protótipo.

## 12. Entregáveis, revisão e aceitação

Entregue Figma organizado conforme seção 10, direção e justificativa, design system documentado, páginas públicas e privadas em alta fidelidade desktop/mobile, estados e variantes, protótipo navegável, anotações de motion/reduced motion/responsividade/acessibilidade, conteúdo e decisões pendentes, checklist e handoff. Apresente link real do Figma apenas se criado/editado com sucesso e com acesso adequado; identifique o que não foi possível. Faça inspeção visual dos frames (sem clipping, inconsistência de espaçamento, excesso de decoração ou legibilidade ruim), verifique componentes/instâncias e conexões, teste fluxos simulados, verifique contraste, reflow 320 e estados de erro. Registre limitações do protótipo e o que exige implementação/teste real. Não avance para código.

Critérios: adulto entende serviço e CTA de imediato; encontra pacote compatível e restrições sem ambiguidade; preço oculto tem variante; comparação não presume atividade; agenda pública não expõe PII e não reserva; formulário não coleta dados identificáveis de crianças; sucesso/erro bem definidos; mídia sem autorização não publica no fluxo; admin simples, com conflito/rascunho/prévia/retirada; fotos reais só autorizadas; animações decorativas não prejudicam; desktop/mobile/tablet crítico coerentes; nenhuma avaliação, certificação, política ou localidade inventada. Entregue relatório de decisões e próximos passos para desenvolvimento após aprovação da proprietária.

---

**Instrução final:** use a personalidade da marca para encantar, mas preserve a clareza de contratação e a segurança de dados. O resultado deve ser um produto reconhecível como Diversão Sem Fio Kids, não um template infantil genérico. Desenvolva o design e o protótipo, não a programação. Em português brasileiro.
