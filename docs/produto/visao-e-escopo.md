# Visão e escopo do produto

Fonte canônica de visão, fontes, marca, público, objetivos e perguntas comerciais em aberto. Origem: seções 1–4, 24 e Anexo A do [documento mestre v1.2](../historico/documento-mestre-v1.2.md) (histórico). A numeração original das seções foi mantida para preservar as referências.

**Situação:** planejamento. Nada aqui está implementado nem validado comercialmente. A prioridade atual de desenvolvimento está em [direção atual](../design/direcao-atual.md).

**Legenda de evidências:** **[C]** confirmado nas fontes fornecidas (não equivale a confirmação de vigência); **[R]** recomendação de projeto; **[H]** hipótese a testar; **[V]** decisão ou informação a validar. Salvo indicação explícita, as especificações são recomendações, não políticas atuais da empresa.

**Escopo do produto:** site institucional e vitrine digital, agenda consultiva, captação de orçamentos e painel de gestão. Sem checkout, pagamento ou reserva automática. Fases e exclusões estão na [seção 20](requisitos-e-aceite.md#20-definição-do-mvp-e-evoluções); o catálogo e as regras, em [regras e catálogo](regras-e-catalogo.md). A situação atual dos materiais citados abaixo está no [inventário de materiais](../../materiais/README.md).

## 1. Resumo executivo

**Visão:** transformar a presença social da Diversão Sem Fio Kids em um canal próprio, confiável, fácil de descobrir e consultar. O site não substituirá o atendimento humano: reduzirá dúvidas repetitivas, organizará o catálogo e encaminhará solicitações contextualizadas à equipe.

**Proposta de valor [C]:** “Diversão para as crianças. Tranquilidade para os pais.” A marca oferece recreação organizada e atividades criativas, segundo as páginas 2 e 3 do portfólio. Não extrapolar isso para promessas de segurança absoluta, resultados pedagógicos, formação profissional ou supervisão aquática sem comprovação.

**Decisão central [R]:** lançar uma vitrine mobile-first, com página inicial memorável, catálogo navegável, galeria curada, calendário de disponibilidade não vinculante, WhatsApp direto como caminho principal e formulário curto opcional com registro de lead, e painel privado. Sem checkout, reserva instantânea ou pagamento no MVP.

**Conceito artístico:** “Um mundo de brincadeiras fora da tomada” — scrapbook de memórias, rabiscos e aquarela, com o plugue original como motivo de narrativa. Não é slogan aprovado; é um conceito interno. Unir a força coral do Instagram à leveza pastel do portfólio, sem fazer a navegação parecer um brinquedo digital destinado à criança.

**Resultado esperado [H]:** visitantes entendem a oferta em poucos segundos, selecionam um pacote ou explicam sua necessidade, consultam a data e conversam com a equipe; a proprietária atualiza o conteúdo sem depender de desenvolvedor.

**Condições de lançamento:** catálogo e preços aprovados, área atendida e WhatsApp confirmados, regras de agenda verificadas, consentimentos de mídia e políticas de privacidade definidos, teste com usuárias reais e restauração de backup demonstrada. O briefing de design original está no [histórico](../historico/prompt-design-original.md).

## 2. Análise da empresa, fontes e identidade visual

### 2.1 Inventário das fontes consultadas

| Fonte | Evidência e abrangência | Limite |
|---|---|---|
| Colorful Cute Illustrative Portfolio Presentation.pdf | 25/25 páginas, texto e composição visual: capa, propósito, história, 7 pacotes, imagens, 7 páginas de avulsos e tabela final de preços | Data de validade, autoria de imagens e condições contratuais não indicadas |
| Perfil-do-instagram.txt | URL oficial `https://www.instagram.com/diversaosemfio.kids/` | Perfil ao vivo não abriu na consulta; não presumir atualização |
| instagram-1.png | Bio, avatar, destaques, feed e link `https://wa.me/5534988300328` | Captura histórica; confirmar número, responsáveis e operação antes de publicar |
| intagram-2.png | Feed com oficinas, espaços recreativos, interações, festas, adultos e crianças | Não prova autorização para republicação nem que todas as imagens sejam próprias |
| intagram-3.png | Feed com registros, vídeos/capas e peça informativa; linguagem colorida | Sem acesso ao conteúdo completo dos vídeos/legendas |
| intagram-4.png | Post com logo coral, lettering branco, “kids” multicolorido e plugue | Não é arquivo vetorial oficial; solicitar original |
| figma-do-projeto.txt | Link `https://www.figma.com/design/cSsQrJ8ye2JckTbLWBniql/Divers%C3%A3o-sem-fio-kids?node-id=0-1` | Consulta de estrutura ao Figma retornou apenas Page 1 (0:1), sem camadas/frames; não há layout anterior para reaproveitar nessa página |
| Texto colado.txt | Briefing de 20 tópicos, requisitos e entregáveis | Preferências são insumos, não aprovação de solução |

### 2.2 Leitura integral do portfólio

- **P. 1:** título multicolorido contornado, textura de giz/aquarela, fundo azul muito claro, foguete, abelha com percurso pontilhado, nuvens, borboleta, flores e rabiscos. A composição sugere movimento e imaginação.
- **P. 2–3:** promessa de diversão e tranquilidade, origem na faculdade e amizade, experiência criativa e acolhedora, autocuidado, paciência e interação. Linguagem afetiva, acessível, em primeira pessoa do plural.
- **P. 4–13:** fichas dos pacotes Mini, Essencial, Intermediário, Premium e Completo, com número de tutoras, crianças, duração, indicação, atividades e gincanas. Páginas pares informativas, ímpares com mosaicos de imagens. Blocos amarelo e azul pastel organizam informações; título verde-menta com contorno escuro. Fotos e imagens de produtos aparecem juntas; não afirmar que cada imagem comprova evento próprio.
- **P. 14–17:** Festa na Piscina (restrição de piscina no local) e Festa do Pijama (sem colchões ou itens para dormir); mosaicos reforçam a diversidade de experiências. A festa do pijama inclui cinema: “Sem Fio” não significa proibir qualquer tela.
- **P. 18–24:** pintura facial, escultura de balões, tererê, fotos Polaroid, fábrica de pulseiras, cabelo maluco e fábrica de slime, com 3 horas declaradas. As páginas trazem fotos de detalhes, atividades e materiais.
- **P. 25:** valores dos cinco pacotes, dois temáticos e oito avulsos; algodão doce só consta nesta tabela, sem descrição própria. A listagem é evidência do valor de referência, não de oferta vigente.

### 2.3 Síntese de marca

**[C]** A captura do Instagram mostra logo coral (amostra RGB 253/87/87, HEX #FD5757, aproximada por compressão/captura), branco, rosa #FD658C, azul-claro #C6EBFE, verde #C6FAAF e plugue em tom azul acinzentado #5F7A8D. O PDF usa pastéis de azul, amarelo, verde, lilás e pêssego. Fontes incorporadas ao PDF incluem Marykate Regular e Handelson Four/Six; não inferir a licença de uso web nem afirmar a fonte do logo. O contraste de título contornado é característico do impresso, mas não deve dominar a interface.

**[C]** A bio se apresenta como “DIVERSÃO SEM FIO | Animações de festas infantis”, festas e eventos, atividades recreativas e convite para contato. A captura mostra contagens históricas; não usar números de seguidores ou posts como selo de confiança. A marca valoriza brincar, fazer, criar e conviver.

**[R]** Tom de voz: alegre, humano, direto e acolhedor, com texto comercial claro. Usar “tutoras” (terminologia do portfólio), não trocar por “pedagogas”, “babás” ou “monitoras certificadas”. Escrever para responsáveis: “Veja o que está incluído”, “Conte sobre sua festa”, “Consulte a data”. Evitar diminutivos em excesso, infantilização dos adultos, garantias absolutas ou chamadas de urgência falsas.

**[V]** Logo em SVG/PNG transparente, manual e licenças, nomes e biografias da equipe, nome jurídico, região atendida, data de fundação, fotos próprias em alta resolução, autorização de mídia, telefone vigente. Não inferir cidade da localização do solicitante ou DDD.

## 3. Público-alvo e hipóteses de personas

A contratação é feita por adultos; as crianças são beneficiárias, não público para cadastro, compras ou publicidade comportamental. As personas abaixo são hipóteses, não resultados de pesquisa.

| Persona [H] | Objetivo | Dores/objeções | Resposta do site |
|---|---|---|---|
| Responsável planejando aniversário em casa | Encontrar recreação compatível com 8–12 crianças | Preço, espaço, segurança, o que levar | Card Mini/Essencial, indicação, duração e FAQ |
| Responsável de festa maior em salão | Entreter grupos de idades variadas | Capacidade, equipe, organização, diferença entre pacotes | Comparação, atividades, fotos verificadas, consulta de data |
| Organizador de escola/empresa | Solicitar proposta para evento coletivo | Orçamento formal, escala, restrições, prazo de retorno | Contato contextualizado, fluxo personalizado para grupos acima de 40 |
| Familiar vindo do Instagram | Entender rapidamente como contratar | Pouco tempo, navegação interna do Instagram, receio de perder informações | Hero direta, CTA, catálogo compacto, WhatsApp e formulário sem cadastro |

**Pesquisa sugerida:** entrevista de 60–90 min com proprietária; 5 a 8 testes formativos com responsáveis adultos (não amostra estatística); observar três contratações reais com consentimento; mapear dúvidas mais frequentes no atendimento sem copiar dados pessoais. Testar: localizar pacote para 18 crianças, verificar data, entender piscina, solicitar orçamento e editar preço no painel. Registrar sucesso, tempo, hesitações e linguagem. Revisar personas após evidências.

## 4. Objetivos e posicionamento digital

| Objetivo | Indicador proposto | Como medir sem excesso de dados |
|---|---|---|
| Compreensão da oferta | Taxa de sucesso em localizar pacote, duração e capacidade | Teste com 5–8 usuários adultos; meta inicial 80% sem ajuda [H] |
| Conversão | Solicitações válidas e cliques no WhatsApp por sessão | Eventos agregados; clique não equivale a conversa ou venda |
| Qualidade dos leads | Proporção de leads qualificados e confirmados | Status no painel, sem enviar telefone ou nome ao analytics |
| Autonomia | Publicar/editar pacote e agenda sem suporte | Teste com proprietária; alvo de até 3 min para edição simples [H] |
| Confiança | Dúvidas recorrentes, erros e desistências | Entrevistas e análise agregada, sem rastreamento invasivo |
| Desempenho | LCP, INP, CLS, erros e disponibilidade | Métricas de campo quando volume suficiente; laboratório no lançamento |

Não inventar taxa de conversão de mercado. Medir linha de base nos primeiros 30–60 dias e revisar mensalmente. SEO local com dados reais: título “Recreação infantil em [cidade confirmada] | Diversão Sem Fio Kids”, páginas de serviços e FAQ visível, sem páginas artificiais por cidade. Estratégia de Instagram: link da bio para home ou página de campanha, parâmetros de origem sem dados pessoais, compartilhar links de pacotes específicos. O site permanece útil mesmo sem conta no Instagram.

## 24. Questões a validar com a proprietária

Classificação: **B** bloqueia publicação funcional/comercial relacionada; **D** decisão de design antes da alta fidelidade; **O** melhoria operacional. As hipóteses não substituem respostas.

| Pri. | Pergunta / decisão | Impacto |
|---|---|---|
| B | Qual nome jurídico, cidade/área atendida, telefone oficial, horário e canal de privacidade? | Contato, SEO local e aviso LGPD |
| B | Os preços da p.25 estão vigentes? Mostrar todos, por item ou trabalhar sob consulta? | Catálogo e orçamento |
| B | As atividades são garantidas ou dependem de idade, tempo, espaço e materiais? | Copy e contratação |
| B | Caça ao tesouro no Completo? Bambolês/cordas nos outros? Pulseira individual no Completo? Pintura criativa difere da facial? | Matriz e comparação |
| B | Escultura de balões: cinco modelos, cinco por criança ou cinco no total? | Serviço avulso |
| B | Algodão doce: duração, quantidade, equipe, máquina, energia e restrições? | Detalhe do serviço |
| B | Faixas etárias atendidas, adaptação inclusiva, responsáveis presentes e condições de segurança? | FAQ, recomendação, operação |
| B | Piscina: quem supervisiona, exigência de guarda-vidas, clima, profundidade, espaço, limite de idade? | Restrições e responsabilidade |
| B | Pijama: pipoca/alimentos incluídos? Quantas fotos? Direitos de filmes? Não há pernoite? | Condições e direitos |
| B | Materiais, alergias, slime, sprays, pintura, pequenos objetos, alimentação; limpeza e cuidados? | Segurança e conteúdo |
| B | Deslocamento, taxas, horas extras, montagem, espaço/energia/água, chuva, cancelamento, sinal/pagamento e contrato? | FAQ e atendimento |
| B | Quantas tutoras disponíveis, equipes simultâneas, equipamentos compartilhados, horários, buffers e fuso? | Agenda e conflitos |
| B | Quando uma data é reservada/confirmada? Pré-reserva? Qual validade e regra de cancelamento? | Estados de agenda |
| B | Quem atualiza agenda e leads, com que rotina e prazo de resposta realista? | Confiabilidade e notificações |
| B | Fotos e vídeos próprios? Quem detém direitos e autorizações específicas de publicação no site? | Galeria e hero |
| B | Depoimentos reais e autorização de uso? Nomes/fotos da equipe autorizados? | Confiança e história |
| B | Política LGPD, bases legais, retenção, responsáveis por direitos e retirada, fornecedores, incidente? | Lançamento seguro |
| D | Logo vetorial, manual de marca, fontes licenciadas, aprovação do coral e paleta pastel, direção A/C? | Design system |
| D | Preferência de fotos na hero, tom de voz, referência de site, nível de animação, mascotinho opcional? | Direção artística |
| D | Proprietária aprova jornada formulário + WhatsApp? Dados mínimos e comparação? | UX e captação |
| O | Orçamento de infraestrutura/manutenção e titularidade das contas, domínio e acesso? | Stack e custo |
| O | Necessidade de segundo admin, calendário externo, vídeos, relatórios e campanhas? | V2 |

**Workshop recomendado:** primeiro validar catálogo, condições de segurança e operação de agenda; depois direitos de imagens e conteúdo; em seguida revisar wireframes, conceito artístico e custos. Registrar resposta, data, responsável e decisão. Não publicar conteúdo pendente como fato. Se faltar autorização de fotos, usar ilustrações e materiais sem identificação; se faltar política de agenda, mostrar consulta.

## Anexo A — Referências externas e fontes do projeto

Fontes primárias: `Colorful Cute Illustrative Portfolio Presentation.pdf` (p. 1–25), `Perfil-do-instagram.txt`, `figma-do-projeto.txt`, `instagram-1.png`, `intagram-2.png`, `intagram-3.png`, `intagram-4.png`, `Texto colado.txt`. Consulta ao Figma em 27/11/2026: página única Page 1 sem frames; Instagram ao vivo indisponível para inspeção, análise baseada nas quatro capturas. Valores do portfólio não foram confirmados com a empresa. Fontes originais e capturas não foram republicadas neste documento para evitar replicação desnecessária de imagens de menores. A situação para incorporação ao repositório público está no [inventário de materiais](../../materiais/README.md).

Referências públicas consultadas em 27/11/2026 (para critérios técnicos e legais, não para informações comerciais):
- W3C, WCAG 2.2 — https://www.w3.org/TR/WCAG22/
- Google, Web Vitals — https://web.dev/articles/vitals
- LGPD, Lei 13.709/2018 — https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm
- Enunciado CD/ANPD nº 1/2023 — https://bibliotecadigital.mj.gov.br/handle/1/10215
- Lei 15.211/2025 — https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/l15211.htm
- Vercel Pricing — https://vercel.com/pricing e https://vercel.com/docs/plans/hobby
- Supabase Pricing — https://supabase.com/pricing
- Supabase Security — https://supabase.com/docs/guides/security/product-security (referência para fase de implementação)
