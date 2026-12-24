> **Documento histórico, não vigente.** Superado pelas fontes temáticas (D32). Estados de implementação descritos aqui estão desatualizados. [Índice do histórico](../HISTORY.md) · [Acompanhamento](../ACOMPANHAMENTO.md)

# DIVERSÃO SEM FIO KIDS

> Diretriz vigente (D22): WhatsApp é o canal principal de contato, orçamento e negociação. CTAs de orçamento levam diretamente à conversa com mensagem contextualizada e editável, sem exigir cadastro, formulário ou gravação de lead; não enviar mensagens automaticamente. Formulário registrado permanece alternativa opcional para quem preferir retorno da equipe, com WhatsApp destacado antes e depois. O painel organiza leads de formulário e permite registro manual de contatos recebidos pelo WhatsApp, notas/status e conversão manual em evento; não é chat, CRM complexo, checkout nem negociação dentro do site. Clique no WhatsApp não prova envio ou contratação. Não incluir PII de crianças, telefone do responsável ou observações privadas em URLs/analytics. O número da empresa precisa ser validado. Disponibilidade é indicativa; confirmação humana.

## Documento mestre de produto, experiência, design e tecnologia

**Versão 1.2 — 28/11/2026 | Planejamento para validação | Português brasileiro**

**Estado de implementação [C]:** fundação local C01-T01 homologada e integrada à main. A rota `/` exibe uma página temporária. A C02-T01 implementou os fundamentos visuais em branch para revisão e homologação, com prévia restrita ao modo de desenvolvimento. Os requisitos de produto e as validações comerciais permanecem pendentes. Veja o [controle de desenvolvimento](controle-de-desenvolvimento.md).

Atualização v1.2: WhatsApp prioritário, design evolutivo e hospedagem final adiada (D22–D25). Atualização v1.1: prioridade de baixo custo, arquitetura de hospedagem a validar e estratégia de backup; Figma como referência visual conforme decisões D11–D15. Ver registro de decisões.

**Escopo:** site institucional e vitrine digital, agenda consultiva, captação de orçamentos e painel de gestão. Este documento não contém implementação, SQL ou layout definitivo. É uma proposta de trabalho para orientar o design, o desenvolvimento e a aprovação pela proprietária.

**Legenda de evidências:** **[C]** confirmado nas fontes fornecidas (não equivale a confirmação de vigência); **[R]** recomendação de projeto; **[H]** hipótese a testar; **[V]** decisão ou informação a validar. Salvo indicação explícita, as especificações deste documento são recomendações, não políticas atuais da empresa.

## Sumário
1. Resumo executivo · 2. Empresa, fontes e identidade · 3. Público · 4. Objetivos e posicionamento · 5. Análise crítica e catálogo · 6. Requisitos funcionais · 7. Requisitos não funcionais · 8. Regras de negócio · 9. Sitemap · 10. Jornadas · 11. Fluxos · 12. Estrutura de páginas · 13. Wireframes · 14. Administração · 15. Direção criativa · 16. Design system · 17. Animações · 18. Arquitetura · 19. Dados · 20. MVP · 21. Roadmap · 22. Complexidade e custos · 23. Riscos · 24. Validações · 25. Aceitação · 26. Checklist. Anexo: referências e decisões.

---

## 1. Resumo executivo

**Visão:** transformar a presença social da Diversão Sem Fio Kids em um canal próprio, confiável, fácil de descobrir e consultar. O site não substituirá o atendimento humano: reduzirá dúvidas repetitivas, organizará o catálogo e encaminhará solicitações contextualizadas à equipe.

**Proposta de valor [C]:** “Diversão para as crianças. Tranquilidade para os pais.” A marca oferece recreação organizada e atividades criativas, segundo as páginas 2 e 3 do portfólio. Não extrapolar isso para promessas de segurança absoluta, resultados pedagógicos, formação profissional ou supervisão aquática sem comprovação.

**Decisão central [R]:** lançar uma vitrine mobile-first, com página inicial memorável, catálogo navegável, galeria curada, calendário de disponibilidade não vinculante, WhatsApp direto como caminho principal e formulário curto opcional com registro de lead, e painel privado. Sem checkout, reserva instantânea ou pagamento no MVP.

**Conceito artístico:** “Um mundo de brincadeiras fora da tomada” — scrapbook de memórias, rabiscos e aquarela, com o plugue original como motivo de narrativa. Não é slogan aprovado; é um conceito interno. Unir a força coral do Instagram à leveza pastel do portfólio, sem fazer a navegação parecer um brinquedo digital destinado à criança.

**Resultado esperado [H]:** visitantes entendem a oferta em poucos segundos, selecionam um pacote ou explicam sua necessidade, consultam a data e conversam com a equipe; a proprietária atualiza o conteúdo sem depender de desenvolvedor.

**Condições de lançamento:** catálogo e preços aprovados, área atendida e WhatsApp confirmados, regras de agenda verificadas, consentimentos de mídia e políticas de privacidade definidos, teste com usuárias reais e restauração de backup demonstrada. O documento complementar `Diversao_Sem_Fio_Kids_Prompt_Design.md` especifica a próxima etapa.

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

## 5. Análise crítica das funcionalidades e catálogo de referência

### 5.1 Catálogo comercial — dados confirmados no portfólio [C]

Todos os valores abaixo vêm da p. 25, sujeitos a confirmação. Capacidade, equipe, atividades e indicações vêm das páginas individuais. O site inicia com preços ocultos até aprovação; depois permite exibição global e por item. Não presumir que pacotes superiores contêm tudo dos inferiores.

| Pacote | Crianças | Tutoras | Duração | Referência | Indicação do PDF |
|---|---:|---:|---:|---:|---|
| Mini (p. 4–5) | Até 8 | 2 | 3h | R$ 500 | Festas pequenas, casa, apartamento, encontros familiares |
| Essencial (p. 6–7) | Até 12 | 3 | 3h | R$ 850 | Aniversários pequenos, casa, chá de bebê, família |
| Intermediário (p. 8–9) | Até 20 | 4 | 3h | R$ 1.000 | Aniversários, salões, condomínios, escolas |
| Premium (p. 10–11) | Até 30 | 5 | 3h | R$ 1.350 | Festas maiores, salões, buffets, condomínios |
| Completo (p. 12–13) | Até 40 | 6 | 3h | R$ 1.750 | Grandes aniversários, confraternizações, oficinas |
| Festa na Piscina (p. 14–15) | 15–30 | 4 | 3h | R$ 950 | Piscina necessária no local |
| Festa do Pijama (p. 16–17) | Até 15 | 2 | 4h | R$ 700 | Não inclui colchões ou itens para dormir |

**Matriz fiel de atividades tradicionais.** ✓ = listado no texto; — = não listado (não significa proibido). A proprietária deve resolver inconsistências entre imagens e texto. Grafia “Bobbie Goods” mantida conforme PDF; confirmar denominação comercial e direito de uso.

| Atividade (p. 4, 6, 8, 10, 12) | Mini | Ess. | Inter. | Prem. | Comp. |
|---|:---:|:---:|:---:|:---:|:---:|
| Pintura criativa | ✓ | ✓ | ✓ | ✓ | ✓ |
| Bobbie Goods | ✓ | ✓ | ✓ | ✓ | ✓ |
| Tatuagem temporária | ✓ | ✓ | ✓ | ✓ | ✓ |
| Bolinha de sabão (1/criança) | ✓ | ✓ | ✓ | ✓ | ✓ |
| Kit de profissões | ✓ | ✓ | ✓ | ✓ | ✓ |
| Blocos de montar | ✓ | ✓ | ✓ | ✓ | ✓ |
| Bambolês | ✓ | — | — | — | — |
| Corda de pular | ✓ | — | — | — | — |
| Pulseira (1/criança) | — | ✓ | ✓ | ✓ | — |
| Fábrica de pulseiras | — | — | — | — | ✓ |
| Espaço musical/karaokê | — | ✓ | ✓ | ✓ | ✓ |
| Piscina de bolinhas com túnel | — | ✓ | ✓ | ✓ | ✓ |
| Mini salão kids | — | — | ✓ | ✓ | ✓ |
| Cabelos malucos | — | — | ✓ | ✓ | Com spray |
| Mini gol | — | — | — | ✓ | ✓ |
| Caça ao tesouro | — | — | — | ✓ | — |
| Fábrica de slime (lembrancinha) | — | — | — | — | ✓ |

| Gincana | Mini | Ess. | Inter. | Prem. | Comp. |
|---|:---:|:---:|:---:|:---:|:---:|
| Corrida do saco | ✓ | ✓ | ✓ | ✓ | ✓ |
| Coelhinho sai da toca | ✓ | ✓ | ✓ | ✓ | ✓ |
| Telefone sem fio | ✓ | ✓ | ✓ | ✓ | ✓ |
| Não toque na cor | ✓ | ✓ | ✓ | ✓ | ✓ |
| Jogo das perguntas | — | — | ✓ | ✓ | ✓ |
| Estátua maluca | — | — | ✓ | ✓ | ✓ |
| Peteca | — | — | — | — | ✓ |
| Pular corda gigante | — | — | — | — | ✓ |
| Dança das cadeiras | — | — | — | — | ✓ |
| Cobra-cega | — | — | — | — | ✓ |

**Pontos críticos:** caça ao tesouro está escrita no Premium, aparece em imagem do Completo, mas não na lista textual do Completo. Bambolês e corda aparecem nas colagens de outros pacotes, porém só constam textualmente no Mini (corda gigante no Completo é gincana distinta). Pintura criativa não é sinônimo confirmado de pintura facial. Não prometer pulseira individual no Completo apenas porque há fábrica. Confirmar se todas as atividades são garantidas ou se a equipe adapta conforme tempo, idade e espaço.

**Festa na Piscina — p. 14:** guerra de bexiga d’água, pistola de água, boias de bichinho variados, basquete na água, pescaria, vôlei na água, golzinho flutuante, oficina de bolhas de sabão gigantes, lança-água, foguete de água, mini tenda para bebês, mini escorrega inflável, pistola de bolhas e splash pad/chafariz. Gincanas: Marco Polo, desafio do tubarão, caça ao tesouro do mar, não toque na cor, cascata de bolhas e jogo da esponja. Exigir piscina no local; presença e atribuições de guarda-vidas, supervisão, faixa etária, condições climáticas e equipamentos devem ser validados. Não declarar que tutoras substituem responsáveis ou salvamento aquático.

**Festa do Pijama — p. 16:** Bobbie Goods com canetinhas, tatuagens temporárias, fábrica de pulseiras da amizade, karaokê, cinema (projetor incluso), tela de cinema, baldes para pipoca, luzes ambiente, fotos Polaroid. Duração de 4h, não é pernoite contratado; não inclui colchões ou itens para dormir. Confirmar se pipoca e quantidade de fotos estão incluídas e direitos de exibição de filmes, quando aplicável.

| Serviço avulso | Preço p. 25 | Duração textual | Observações |
|---|---:|---|---|
| Pintura facial (p. 18) | R$ 350 | 3h | Produtos específicos para pintura facial infantil; validar alergias e uso |
| Escultura de balões (p. 19) | R$ 350 | 3h | “Até 5 esculturas em cores variadas”; confirmar se são modelos, por criança ou total |
| Tererê no cabelo (p. 20) | R$ 350 | 3h | Quantidade e materiais não especificados |
| Fotos Polaroid (p. 21) | R$ 350 | 3h | Limite de fotos/impressões e autorização a validar |
| Fábrica de pulseiras (p. 22) | R$ 200 | 3h | Capacidade e materiais não especificados |
| Cabelo maluco (p. 23) | R$ 280 | 3h | Produtos, restrições etárias e alergias a validar |
| Fábrica/oficina de slime (p. 24) | R$ 650 | 3h | Padronizar nome; validar materiais, quantidade e segurança |
| Algodão doce (p. 25) | R$ 500 | Não informada | Sem página própria; validar duração, quantidade e condições alimentares |

### 5.2 Decisões de produto e custo-benefício

| Ideia | Decisão | Justificativa / condição |
|---|---|---|
| Vitrine com comparação | MVP | Capacidade, tutoras e duração são diferenciais objetivos. Comparar 2–3 pacotes, não 7 simultaneamente no celular |
| Recomendador | V2 (ou MVP ampliado se testes indicarem) | Regra determinística simples, sem IA; sugerir o menor pacote compatível e alternativas por atividade. Não forçar upgrade |
| Agenda pública | MVP | Reduz dúvidas de data, desde que atualizada. Mostrar estado desconhecido e “sujeito à confirmação” |
| WhatsApp prioritário + formulário opcional | MVP | Registro reduz perda de lead; canal direto preserva escolha. Não enviar mensagens automaticamente |
| Galeria de álbuns | MVP fotos; vídeos V2 | Fotos próprias autorizadas; não usar banco de imagens como trabalho realizado |
| Depoimentos | Módulo MVP condicional | Esconder seção sem registros autorizados, não preencher com ficção |
| Personalização de experiência | V2 consulta, não carrinho | Combinar interesses e avulsos sem prometer soma de preços ou disponibilidade |
| Mascote | Opcional V2 | Plugue, abelhinha ou foguete como narrativa; exige aprovação, desenho original, versões e acessibilidade |
| Campanhas sazonais | V2 | Páginas reais por ocasião, CTA contextualizado; sem urgência falsa |
| Feed Instagram automático | Adiar | API/embeds, dependência externa, privacidade de menores, peso e autorização. Link + curadoria manual é mais confiável |
| Integração calendário externo | V2 | Somente após validar origem da verdade e sincronização, evitando conflitos e dados expostos |
| CRM completo, pagamento, login cliente, chatbot/IA | Não recomendar agora | Maior custo, dados sensíveis, atendimento humano suficiente, regras comerciais indefinidas |

**Recomendador futuro:** tipo de festa, quantidade inteira positiva, data opcional e preferências de atividade. Tradicional: 1–8 Mini, 9–12 Essencial, 13–20 Intermediário, 21–30 Premium, 31–40 Completo, acima de 40 contato personalizado. Se preferir atividade exclusiva, exibir opção compatível e explicar. Piscina 15–30 e confirmação de piscina; pijama até 15. Se condições não atendidas, não sugerir como adequado, oferecer consulta. Não estabelecer idade mínima nem somar avulsos sem regra validada. “Sugestão inicial, sujeita à confirmação da equipe.”

## 6. Requisitos funcionais

P0 = indispensável para MVP; P1 = V2; P2 = futuro/opcional. A aceitação detalhada está na seção 25.

| ID | Pri. | Requisito / comportamento |
|---|---|---|
| RF01 | P0 | Home responsiva, proposta, navegação, CTAs e links institucionais |
| RF02 | P0 | Catálogo de tradicionais, temáticas e avulsos com detalhes e filtros simples |
| RF03 | P0 | Exibir capacidade, tutoras, duração, indicação, atividades, restrições e preços conforme flag; ocultar no HTML/API pública se desabilitado |
| RF04 | P0 | Comparar até 3 tradicionais selecionados, diferenças explícitas, sem inferência de inclusão |
| RF05 | P0 | Galeria por categoria/álbum, miniaturas, ampliação acessível e somente mídias aprovadas |
| RF06 | P0 | Agenda pública mensal, legenda textual, estados disponível/limitada/indisponível/a consultar, data selecionável |
| RF07 | P0 | Formulário alternativo de orçamento com origem, pacote e data preenchíveis, validação servidor, protocolo após gravação |
| RF08 | P0 | WhatsApp prioritário direto e contextualizado sem formulário obrigatório, link para Instagram, alternativa de copiar mensagem |
| RF09 | P0 | Quem Somos, FAQ, contato, privacidade e canal de remoção/solicitação de direitos |
| RF10 | P0 | Depoimentos e eventos públicos opcionais, publicados apenas quando autorizados |
| RF11 | P0 | Login privado, recuperação e autenticação multifator administrativa |
| RF12 | P0 | Dashboard com próximos eventos, leads pendentes, agenda e atalhos |
| RF13 | P0 | Cadastro, edição, cancelamento, status e bloqueio de eventos, checagem de conflito e histórico |
| RF14 | P0 | Cadastro/edição/ordenação/ativação de pacotes, serviços, atividades e preço, prévia de publicação |
| RF15 | P0 | Upload, categorização, álbuns, metadados, autorizações, publicação e retirada de mídias |
| RF16 | P0 | Gestão de conteúdo (hero, equipe, FAQ, depoimentos, contatos e redes) sem HTML livre |
| RF17 | P0 | Gestão de leads de formulário ou registro manual de atendimento externo, status, notas, filtros, vínculo com evento e abertura de WhatsApp |
| RF18 | P0 | Configurações de agenda, equipe/capacidade, conta, preço global, dados da empresa |
| RF19 | P0 | Auditoria mínima de ações críticas, exclusão/retirada controlada, backup e restauração |
| RF20 | P0 | Notificação administrativa de novo lead (e-mail sem PII desnecessária) e fallback no dashboard |
| RF21 | P1 | Recomendador, sugestões e personalização consultiva |
| RF22 | P1 | Vídeos sob demanda, campanhas, eventos públicos detalhados, relatórios agregados |
| RF23 | P1 | Múltiplos perfis administrativos, sincronização externa se necessidade comprovada |
| RF24 | P2 | Mascote, montagem de experiência, automações avançadas — condicionados a aprovação |

## 7. Requisitos não funcionais

| ID | Requisito | Meta/teste inicial |
|---|---|---|
| RNF01 | Responsividade | 320–1440+ px sem rolagem horizontal indevida; tabelas podem ter área rolável sinalizada |
| RNF02 | Acessibilidade | WCAG 2.2 AA como alvo; teclado, foco, semântica, labels, leitores de tela, zoom 200%, reflow 320px, contraste 4,5:1 normal e 3:1 grande e componentes relevantes |
| RNF03 | Interação | Alvos preferenciais 44×44 px, foco visível e não encoberto; mínimo WCAG aplicável 24 px com exceções |
| RNF04 | Movimento | prefers-reduced-motion, sem flashes, sem scroll-jacking, pausar movimento contínuo quando aplicável |
| RNF05 | Performance | LCP ≤2,5s, INP ≤200ms, CLS ≤0,1 no percentil 75 quando dados reais suficientes; Lighthouse mobile como diagnóstico, não garantia |
| RNF06 | Peso | Orçamento inicial de transferência da home ≤1 MB em carga fria típica [R]; hero responsiva alvo ≤250 KB; JS próprio inicial alvo ≤180 KB comprimido; revisar com medições |
| RNF07 | Segurança | HTTPS, MFA, privilégio mínimo, validação servidor, RLS/ACL, proteção contra spam, sessão expira, CSRF quando aplicável, segredo só servidor |
| RNF08 | Privacidade | PII e dados infantis não públicos; mídia com autorização; sem pixels comportamentais de crianças; política clara e fluxo de retirada |
| RNF09 | Confiabilidade | Alvo interno 99,5% mensal (não SLA contratado), fallback de WhatsApp, erros monitorados; agenda desconhecida em falha |
| RNF10 | Recuperação | RPO alvo 24h, RTO alvo 8h úteis [H], backup banco + arquivos, restauração testada antes do lançamento |
| RNF11 | Manutenção | Tipos, migrações versionadas, ambientes separados, dependências fixadas, testes CI e manual da proprietária |
| RNF12 | SEO | HTML indexável, títulos únicos, canonical, sitemap, robots, OG, dados estruturados verdadeiros, admin fora do índice (mas autenticação real) |
| RNF13 | Usabilidade | Conteúdo administrativo em pt-BR; datas DD/MM/AAAA, horário local, BRL; ações destrutivas confirmadas, feedback e prévia |

## 8. Regras de negócio

### 8.1 Catálogo e orçamento

- RB01: itens possuem rascunho/publicado/inativo; apenas publicados aparecem. Slug estável, redirecionar em renomeações. Desativar não apaga histórico.
- RB02: capacidade máxima e mínima (quando conhecida), tutoras, duração e atividades são independentes por pacote; preço em centavos BRL, nullable; exibir apenas se preço global e individual aprovados. Sem preço oculto em metadados, dados estruturados ou API anônima. “Consulte o valor” se oculto.
- RB03: alterações no catálogo não modificam orçamento enviado ou evento confirmado; registrar snapshot do pacote, valor acordado e condições no evento. Valores do PDF não representam preço final até validação.
- RB04: solicitação não é reserva, não bloqueia automaticamente; resposta da equipe é necessária. Formulário não coleta nome da criança, data de nascimento, escola, documentos, foto ou diagnóstico. Faixa etária agregada opcional; instruir não incluir dados de crianças em observações.
- RB05: lead: novo → em atendimento → proposta enviada → convertido/encerrado (sem contratação); cancelar/arquivar com motivo. Um lead pode originar evento após confirmação; deduplicar envio por chave de idempotência, sem mesclar pessoas por nome.
- RB06: WhatsApp por URL validada e mensagem editável. Fluxo direto não cria lead até registro manual; fluxo de formulário opcional confirma registro antes de exibir protocolo; WhatsApp direto permanece disponível sem registro. Link não comprova envio. Não incluir contato do responsável ou dados privados em analytics/UTM.

### 8.2 Agenda pública x privada

**Modelo recomendado:** calendário por intervalos, não apenas data ocupada. Configurar horários de atendimento, tutoras habilitadas ou equipes com capacidade, tempo de preparação/deslocamento e recursos limitantes. A configuração real exige aprovação da operação. Se a empresa não trabalha simultaneamente, capacidade inicial = uma equipe; arquitetura aceita ampliar sem reescrever o site.

- RB07: armazenar instantes em UTC, exibir em fuso IANA configurado (proposta America/Sao_Paulo, confirmar); intervalo [início, fim), fim > início; janela ocupada inclui buffers anteriores/posteriores.
- RB08: evento: rascunho/pendente → confirmado → realizado ou cancelado. Somente confirmado consome recursos por padrão; bloqueio manual e retenção temporária aprovada podem consumir recursos. Retenção com vencimento e liberação automática só se a operação precisar (V2). Cancelar libera recursos, preserva histórico privado.
- RB09: confirmar evento em transação com bloqueio de recursos/checagem concorrente; sobreposições podem coexistir se equipes/tutoras/equipamentos distintos suficientes, buffers e capacidade respeitados. Não confiar no status do calendário visto pelo visitante. Mesmo dia pode ter múltiplos eventos em horários distintos.
- RB10: para pacote e janela conhecidos, calcular se há capacidade para duração + buffers dentro dos horários. Se ao menos uma janela compatível e cobertura de dados confiável, estado “disponível”; se poucas janelas ou só parte do dia, “limitada”; se nenhuma, “indisponível”; se não configurado, desatualizado ou falha, “a consultar”. Limite de “poucas” a definir; para calendário sem pacote, mostrar disponibilidade indicativa do serviço padrão configurado, não de todos os pacotes. Evitar falsa precisão.
- RB11: agenda pública retorna somente dia e estado agregado, timestamp de atualização (sem nomes, endereços, títulos privados, contagem de crianças, tutoras ou horários específicos de eventos). Nunca expor tabela administrativa ao navegador anônimo. Datas passadas não selecionáveis para consulta. Estado “a consultar” continua com contato; data indisponível oferece outra data/consulta excepcional, sem promessa.
- RB12: proprietária atualiza agenda em cada confirmação/cancelamento/bloqueio; sugerir lembrete interno quando não revisada por prazo configurável (ex. 7 dias, validar). Cache curto e invalidação após alteração; se dado obsoleto, não indicar livre. Exibir texto “Disponibilidade indicativa. Confirme horário e equipe com a gente.”
- RB13: evento público só aparece em objeto separado com título, resumo, local público e horário aprovados; não derivar de evento particular. No MVP pode ficar desabilitado.

### 8.3 Conteúdo e autorizações

- RB14: mídias ficam privadas enquanto rascunho/pendentes. Registrar origem, titular dos direitos, evidência de autorização, finalidade/site, escopo, situação e data; publicar somente se direitos verificados e autorização adequada dos responsáveis por menores identificáveis registrada. Se não houver autorização, utilizar fotos de materiais, ambiente sem pessoas identificáveis ou ilustração rotulada.
- RB15: revogação/retirada despublica, invalida URLs/cache e inicia exclusão dos derivados conforme política; não prometer apagar cópias externas. Originais privados, evidências com acesso restrito. Não expor identificação de menor no alt text ou nome de arquivo.
- RB16: depoimentos exigem origem, texto real, autorização e nome público aprovado (ou anonimizado com permissão); não publicar avaliações fictícias, estrelas agregadas sem base ou imagem de criança como avatar.
- RB17: FAQ só publicada após aprovação; perguntas sem resposta não aparecem como afirmações comerciais. Equipe: foto e nome aprovados, sem certificação inventada.
- RB18: toda mudança sensível registra autor, data e ação (sem despejar PII em logs); alterações de preço/agenda são refletidas sem deploy manual; somente conta autorizada pode publicar.

## 9. Sitemap e arquitetura de informação

Menu recomendado: **Início · Quem somos · Experiências · Pacotes · Galeria · Agenda · Contato**. CTA “Solicitar orçamento pelo WhatsApp”. FAQ e privacidade no rodapé; no mobile menu recolhido + CTA principal visível. Experiências na home com âncora, porque duplicaria catálogo em página própria; “Quem somos” inicialmente âncora, com página própria apenas se houver equipe/história suficiente. Header usa links consistentes em todas as páginas.

| Rota | Conteúdo / indexação |
|---|---|
| `/` | Home, resumo história, experiências, pacotes, galeria, confiança, jornada, agenda teaser, FAQ e CTA |
| `/#quem-somos` e `/#experiencias` | Âncoras; não páginas duplicadas |
| `/pacotes` | Catálogo agrupado, filtros, comparação |
| `/pacotes/[slug]` | 7 detalhes de pacotes (publicados) |
| `/servicos/[slug]` | 8 detalhes avulsos, apenas com informações aprovadas; algodão doce pode iniciar como card sob consulta |
| `/galeria` e `/galeria/[album]` | Galeria e álbum se houver volume; alt/legendas sem PII |
| `/agenda` | Calendário consultivo; eventos públicos opcionais |
| `/orcamento` | Formulário; parâmetros apenas pacote e data, sem PII |
| `/contato` | Canal oficial, horários/região quando confirmados, Instagram e formulário linkado |
| `/privacidade` e `/direitos-e-imagem` | Aviso LGPD, contato para direitos e retirada de mídia (podem ser uma página com âncora) |
| `/404` | Caminhos para home e contato |
| `/admin/login`, `/admin/recuperar`, `/admin/mfa` | Autenticação; não indexar |
| `/admin` | Dashboard |
| `/admin/agenda`, `/admin/eventos/[id]` | Calendário privado, lista, cadastro/edição, bloqueios |
| `/admin/catalogo`, `/admin/catalogo/[id]`, `/admin/atividades` | Pacotes/avulsos e atividades |
| `/admin/galeria`, `/admin/galeria/[id]` | Biblioteca, álbuns, autorizações |
| `/admin/orcamentos`, `/admin/orcamentos/[id]` | Leads, histórico, status, conversão |
| `/admin/conteudo` | Home, história, equipe, FAQ, depoimentos |
| `/admin/configuracoes` | Empresa, contatos, agenda, conta e segurança |

V2: `/experiencias/[categoria]`, `/recomendador`, `/campanhas/[slug]` somente se conteúdo exclusivo justifica; não indexar busca interna e filtros duplicados.

## 10. Jornada do usuário e conversão

| Fase | Pensamento/risco [H] | Resposta do produto | Sinal de sucesso |
|---|---|---|---|
| Descoberta | “O que elas fazem?” (Instagram/Google) | Hero clara, foto real, subtítulo e CTA | Entende oferta sem rolar |
| Interesse | “É apropriado para minha festa?” | Categorias por experiência e indicação dos pacotes | Visita detalhe |
| Avaliação | “Quanto custa, quantas crianças e tutoras?” | Fatos em mesma ordem, comparação, restrições sem esconder | Compara/seleciona |
| Confiança | “Posso confiar?” | História, equipe autorizada, fotos reais, transparência, FAQ | Compreende limites e contratação |
| Data | “Estão disponíveis?” | Calendário indicativo, seleção e mensagem de confirmação | Data preenchida |
| Contato | “Não quero formulário longo” | Formulário curto ou WhatsApp direto | Envio válido ou clique |
| Atendimento | “Meu pedido foi recebido?” | Protocolo e orientação; sem prazo inventado | Lead atendido no painel |
| Fechamento | “Está reservado?” | Confirmação humana, condições combinadas, evento privado | Status confirmado |
| Retorno | “Quero indicar/contratar novamente” | Link compartilhável, site atualizado, retorno voluntário; sem marketing automático | Retorno agregado/indicação |

Mobile-first: testar navegador interno do Instagram, navegação voltar, autofill nome/telefone, teclados numéricos, conexão lenta. Não bloquear rolagem com popup, não abrir WhatsApp sem clique. Preservar pacote/data ao voltar; não armazenar PII local por padrão. CTA flutuante discreto, sem sobrepor calendário, footer, formulário ou foco; no formulário ocultar ou substituir por ação contextual.

## 11. Fluxos públicos e administrativos

**A. Descoberta:** Instagram → Home → Pacotes → filtro → detalhe ou comparação → WhatsApp contextualizado → atendimento. Alternativa: formulário opcional → gravação → protocolo → WhatsApp. Alternativa: contato direto, sem obrigar a escolher pacote.

**B. Data primeiro:** Agenda → mês → dia → estado e nota → escolher pacote (opcional) → WhatsApp contextualizado (ou formulário opcional) → confirmação humana. Se indisponível: outra data ou contato; se falha: estado a consultar, sem calendário fictício.

**C. Galeria:** Home → galeria → filtro → álbum → modal de mídia → fechar (foco retorna ao item) → “Conhecer pacotes”. Imagens indisponíveis: placeholder neutro e texto, nunca imagem simulando evento real.

**D. Administração:** login → MFA → dashboard → atalhos. Novo lead (formulário ou registro manual de contato WhatsApp) → revisar → atendimento WhatsApp → registrar proposta → converter → formulário de evento → verificar capacidade → confirmar ou resolver conflito → agenda pública recalculada. Ações cancelamento e edição seguem RB08–12. Sem conversão automática por clique.

**E. Conteúdo:** catálogo → editar rascunho → prévia → publicar → atualização/cache → mensagem de sucesso. Galeria → upload privado → registrar origem/autorização → validar → publicar; retirar → confirmar → remover público/cache → auditoria. Erro de upload mantém rascunho e permite repetir.

## 12. Estrutura detalhada das páginas públicas

### 12.1 Ordem da home (recomendada)

1. **Header:** logo original, menu, CTA orçamento pelo WhatsApp; sticky compacto após rolagem apenas se não ocupar área excessiva; mobile drawer acessível, fechar por botão/Esc e foco retido.
2. **Hero:** H1 “Diversão para as crianças. Tranquilidade para os pais.” Apoio sugerido “Recreação infantil, brincadeiras e oficinas para transformar sua festa em momentos de imaginação e alegria.” CTA “Solicitar orçamento pelo WhatsApp” e secundário “Conhecer pacotes”. Foto principal e até duas secundárias autorizadas em colagem; rabisco do plugue conduz à imagem, decoração atrás. Sem vídeo automático, sem texto sobre rosto, sem esconder CTA abaixo de colagem no mobile.
3. **Faixa de valor:** três pontos qualitativos baseados no portfólio: atividades criativas, pacotes por tamanho de festa, tutoras conforme pacote. Não inventar números de eventos, certificações ou garantias.
4. **Experiências:** 5 categorias agrupadas (arte/oficinas; gincanas e brincadeiras; música e imaginação; beleza divertida; espaços e festas temáticas). Cada card com foto/ícone, uma frase e link ao catálogo filtrado. Pintura facial aparece como avulso, não automaticamente em tradicionais.
5. **Pacotes:** mostrar três amostras representativas (Mini, Intermediário, Completo), rotuladas por capacidade, não “mais vendido”; CTA “Ver todos os pacotes” e destaque de festas temáticas/avulsos. Cards mantêm nome, capacidade, tutoras, duração, preço quando habilitado e detalhe. Se dados desatualizados, consulta.
6. **Quem somos:** história da faculdade e amizade, significado Sem Fio, foto de equipe autorizada ou foto de materiais; sem nomes não confirmados.
7. **Galeria teaser:** mosaico de 4–6 fotos aprovadas, link “Ver galeria”; fotos de oficinas, brinquedos, bastidores. Não inferir eventos de imagens de catálogo.
8. **Como contratar:** três passos — conheça/compartilhe sua ideia; consulte data e envie detalhes; confirme com a equipe. “Consultar agenda” e “Solicitar orçamento”.
9. **Agenda teaser:** CTA para mês atual e legenda curta; só mostrar mini-calendário se não duplicar página pesada. Preferência: ilustração de calendário + status/CTA, sem 42 células na home.
10. **Confiança/depoimentos:** conteúdo factual (explicação de equipe por pacote e processo); depoimentos só se aprovados. Pode integrar história/como contratar caso não haja avaliações.
11. **FAQ:** 5–7 perguntas aprovadas, accordion com HTML acessível; link contato para restantes.
12. **CTA final e rodapé:** “Vamos planejar a diversão da sua festa?”; botões orçamento e WhatsApp, Instagram, navegação, área/horário confirmados, privacidade e direitos de imagem; sem endereço residencial. Rabiscos e flores nas bordas, link legível.

### 12.2 Detalhes e decisões de interface

| Tela | Hierarquia / componentes | Interação e responsividade |
|---|---|---|
| Catálogo | H1, intro, abas/filtros tradicional/temática/avulso, quantidade (opcional), cards, barra de seleção, CTA | Desktop grid 3 ou 4; mobile 1 coluna, filtros em chips roláveis com indicação ou select; mostrar contagem e limpar filtro; sem resultado → contato |
| Detalhe de pacote | Breadcrumb, nome, foto aprovada, fatos em 3 tiles, preço opcional, condições, lista agrupada de atividades/gincanas, fotos, outros pacotes | Desktop duas colunas com resumo/CTA; mobile fatos e CTA antes das listas, detalhes expansíveis se longo, sem ocultar restrições |
| Comparação | Selecionar 2–3 tradicionais, fatos, diferenças e matriz de atividades; legenda “não listado” | Desktop tabela com cabeçalho; mobile 2 por vez + tabela rolável com primeira coluna fixa se acessível ou cards linha a linha; selecionar/remover sem perder foco; CTA por pacote |
| Detalhe avulso | Nome, foto, duração/condições confirmadas, preço quando aprovado, contato | Não mostrar campos de capacidade/tutoras inexistentes como 0; não combinar valores automaticamente |
| Galeria | Título “Memórias de muita diversão”, chips, álbuns com capa, mosaico | Grid CSS com DOM em ordem de leitura; modal com Esc, setas, legendas, foco restaurado; carregar sob demanda; vídeo V2 sem autoplay |
| Agenda | Mês atual, navegação mês anterior/próximo, legenda, 7 colunas, painel dia selecionado, CTA | Mobile mês inteiro sem scroll lateral; nomes abreviados de dias, célula com texto/ícone e rótulo acessível; lista alternativa de datas; foco/teclado. Data sem informação = a consultar |
| Orçamento | Contexto, instrução, pacote/data pré-preenchidos, formulário, aviso LGPD e CTA | Uma coluna mobile; desktop largura 640–720; manter valores em erro; confirmação só após gravar; WhatsApp prioritário |
| Contato | WhatsApp, Instagram, cidade/área/horários se confirmados, política de privacidade | Links com rótulos claros, copiar contato, sem mapa ou endereço não fornecido |
| Privacidade/direitos | Aviso em linguagem simples, finalidades, compartilhamento, direitos, contato, retirada de mídia | Tipografia de leitura, índice de seções; sem linguagem contratual não aprovada |
| 404 / falhas | “Ops! Esse caminho saiu da brincadeira.” + voltar à home/pacotes/contato | Ilustração leve, não impedir navegação. Erro real com mensagem e tentar de novo |

### 12.3 Hero: três alternativas

A. Colagem scrapbook com fotografia principal e duas pequenas (recomendada): prova visual + assinatura artesanal. B. Ilustração imersiva em aquarela: distintiva, útil se faltarem fotos aprovadas, mas menor evidência comercial. C. Vídeo de eventos em tela cheia: emocional, porém pesado, risco de autorização e legibilidade. Usar A com fallback B; não usar C como hero. Logo original sem refazer lettering; pedir vetor.

### 12.4 Formulário de orçamento

Campos obrigatórios propostos: nome do responsável adulto, WhatsApp/telefone, cidade, tipo de evento e quantidade aproximada de crianças (opção “a definir”, se a operação aceitar). Data (selecionada ou “a definir”), faixa etária agregada, pacote, horário aproximado e observações opcionais; não pedir endereço exato. Se piscina, campo condicional “O local tem piscina?” (sim/não/a definir). Mostrar aviso “Não informe nomes, dados de saúde ou outros dados pessoais de crianças.” Telefone com DDD, aceitar formato internacional, validar servidor; data futura ou a definir; número positivo; limite de texto (ex. 500 caracteres), não rejeitar nomes acentuados. Informar finalidade de contato e link privacidade; não usar consentimento genérico como condição para marketing. Validar base legal do atendimento pré-contratual. Sem cadastro, CAPTCHA invisível só se abuso justificar e com alternativa acessível.

Mensagem proposta após gravação: “Recebemos sua solicitação! Protocolo [ID]. A equipe vai confirmar disponibilidade e condições. Isso ainda não é uma reserva. Se preferir, continue pelo WhatsApp.” Se falhar: “Não conseguimos registrar agora. Tente novamente ou fale pelo WhatsApp.” Sem fingir recebimento. Mensagem WhatsApp: “Olá! Gostaria de saber mais sobre [pacote/experiência]. Minha festa será em [data ou a definir], em [cidade], para cerca de [quantidade] crianças. Podemos conversar sobre disponibilidade e orçamento?” Não incluir dados sensíveis; usuário revisa e envia. Número identificado na captura: 5534988300328, validar antes de ativar.

### 12.5 FAQ editorial (respostas provisórias, publicar após aprovação)

| Pergunta | Base possível |
|---|---|
| Qual a duração? | Portfólio: tradicionais e piscina 3h; pijama 4h; sete avulsos 3h; algodão doce a validar |
| Quantas crianças? | Limites por pacote na tabela, acima de 40 consulta personalizada (proposta) |
| O que inclui? | Remeter à lista de cada pacote, não inventar cumulatividade |
| Festa na piscina precisa de piscina? | Sim, portfólio; responsabilidades de segurança a validar |
| Festa do pijama inclui colchões? | Não, conforme PDF; detalhes de cinema/pipoca a confirmar |
| Como reservar? | Proposta: consulta, orçamento e confirmação humana; contrato/sinal a validar |
| Quais idades? Onde atendem? | Sem dados confirmados; validar |
| Materiais, espaço, alergias, chuva, deslocamento, pagamento, cancelamento e hora extra? | Validar política com proprietária, inclusive atendimento inclusivo e necessidades especiais por canal privado |

## 13. Wireframes conceituais e comportamento responsivo

Representações textuais de baixa fidelidade. Não são layouts finais; indicam hierarquia e relações, sem depender de coordenadas absolutas. Asterisco indica conteúdo condicional.

### Home — desktop 1440 px / mobile 390 px

```text
DESKTOP                                  MOBILE
[Logo]  [Menu]            [Orçamento]   [Logo]       [Menu]
-------------------------------------   [H1 emocional]
[H1 emocional]      [Foto principal]   [Apoio]
[Apoio]             [Polaroid 1/2]     [Solicitar orçamento]
[Orçamento] [Pacotes] [Rabisco plugue]  [Conhecer pacotes]
[3 pontos de valor comprováveis]       [Colagem compacta]
[Experiências: 5 cards]                [3 pontos de valor]
[Mini] [Intermediário] [Completo]       [Experiências 1/2 col.]
[Todos os pacotes / Temáticas]         [3 cards de pacotes]
[História]             [Equipe*]       [Ver todos]
[Galeria: mosaico / Ver galeria]       [História e foto*]
[3 passos de contratação]             [Mosaico 2 col.]
[Agenda: chamada / Consultar]          [3 passos verticais]
[Confiança / depoimentos*]             [Consultar agenda]
[FAQ]                                   [Confiança* / FAQ]
[CTA orçamento pelo WhatsApp + WhatsApp]             [CTA final]
[Rodapé]                                [Rodapé em grupos]
```

Interações: menu, âncoras, botões, cards clicáveis com ação textual, galerias, accordion; decoração não recebe foco. Hierarquia mantém CTA acima da primeira rolagem em aparelho comum, sem exigir altura fixa. Animações de entrada limitadas a elementos decorativos e não atrasam conteúdo.

### Catálogo e detalhe

```text
CATÁLOGO                      DETALHE
[Header / breadcrumb]         [Header / breadcrumb]
[H1 + explicação]             [H1 nome do pacote]
[Tradicional | Temática...]   [Foto] [Capacidade/Tutoras/Duração]
[Quantidade*] [Limpar]        [Preço* / Consultar] [CTA orçamento pelo WhatsApp]
[Card] [Card] [Card]           [Condições visíveis]
[Card] [Card] ...              [Atividades por categoria]
[Comparação: 2 selecionados]  [Gincanas / fotos aprovadas]
[Ver comparação]              [Veja também] [CTA]
[CTA contato / Footer]        [Footer]
```

Mobile: filtros em controles simples, cards com foto pequena e fatos destacados; comparação abre tela/painel dedicado, sem perder seleção ao voltar. Detalhe: H1, foto leve, fatos, restrições, CTA, atividades. Modal de comparação só se for acessível em telas estreitas; alternativa é rota/página. Animação: elevação discreta do card e check de seleção, sem mudar ordem nem tamanho.

### Galeria / Álbum

```text
[Header] [H1 / texto de contexto]
[Todos | Oficinas | Brincadeiras | ...]
[Álbum/capa] [Álbum/capa] [Álbum/capa]
[Foto] [Foto maior] [Foto]   [Carregar mais]
[CTA conhecer pacotes] [Footer]
Modal: [Fechar] [Anterior] [Foto] [Próxima] [Legenda]
```

Mobile: mosaico de 2 colunas, 1 se necessário; imagens em ordem de leitura, modal com gesto opcional e botões; focos e texto alternativo. Sem autoavanço. Estado vazio orienta para outros álbuns; seção pode ficar oculta até conteúdo aprovado.

### Agenda / orçamento

```text
AGENDA                           ORÇAMENTO
[H1 + explicação indicativa]     [H1 / Não é uma reserva]
[< Mês Ano >]                    [Resumo pacote* e data* / editar]
[Legenda estados + rótulos]      [Nome adulto] [Telefone]
[Seg Ter Qua Qui Sex Sáb Dom]    [Cidade] [Tipo de evento]
[ 1   2   3  ...             ]   [Quantidade] [Data/a definir]
[Data selecionada + estado]      [Faixa etária*] [Pacote*]
[Consultar esta data]            [Piscina?*] [Observações*]
[Atualizado em...]               [Aviso privacidade]
[Contato alternativa]            [Enviar solicitação]
                                 [WhatsApp prioritário]
                                 [Sucesso/protocolo OU erro]
```

Desktop: agenda 2 colunas (grade + painel), formulário em coluna única ou pares curtos. Mobile: agenda cabe em 320px, datas com alvos adequados; se não couber sem comprometer alvos, lista alternativa e espaçamento adaptado. Não usar verde/vermelho como únicos sinais. Formulário recebe pacote/data, não duplica campos, preserva dados após erro; confirmação visível e anunciada. Sem confete bloqueando informação.

### Telas institucionais e administrativas

Quem somos é seção: foto/ilustração, história, propósito e convite. Contato é página curta: links, dados confirmados, FAQ e formulário. Privacidade: documento legível sem animações. 404: ilustração curta e links. Em todos, header e footer consistentes.

```text
ADMIN DESKTOP                    ADMIN MOBILE
[Sidebar] [Topo / conta]         [Menu] [Título] [Conta]
[Resumo 3 indicadores]          [Atalhos principais]
[Próximos eventos]              [Cards resumo]
[Leads recentes]                [Lista próxima agenda]
[Atalhos: + evento, + foto]      [Leads recentes]
[Sidebar links + sair]          [Menu drawer + sair]

EDITOR DE PACOTE                 EDIÇÃO EVENTO
[Breadcrumb / título]            [Data / início / fim / fuso]
[Status / salvar / prévia]       [Pacote / crianças / tutoras]
[Nome / descrição / slug]       [Responsável / contato]
[Capacidade / duração / equipe] [Local privado / observações]
[Preço / mostrar?]               [Recursos / buffers / status]
[Atividades e gincanas]          [Checar conflitos]
[Foto / condições]               [Salvar rascunho / confirmar]
[Publicar]                       [Cancelar evento com confirmação]
```

Outros frames admin: login/recuperação/MFA; catálogo/lista com status; galeria/biblioteca + upload e evidência de autorização; leads/lista + detalhe com histórico; conteúdo por abas; configurações. Tabelas viram cards com rótulos no mobile; ações principais fixas somente se não encobrirem campos. Desenhar vazios, falhas, carregamento, sem acesso e confirmação de ação destrutiva. Admin não precisa de animações decorativas.

## 14. Planejamento do painel administrativo

**Princípio:** mesma marca, menos decoração. Interface funcional para proprietária sem conhecimento técnico. Uma conta proprietária no MVP; funções adicionais só quando pessoas distintas realmente precisarem. Sem autoinscrição. Sidebar: Visão geral, Agenda, Catálogo, Galeria, Orçamentos, Conteúdo, Configurações. Botão de abrir site público; não misturar sessões públicas/privadas.

| Módulo | Tela e ações | Validação / estado / cuidados |
|---|---|---|
| Login e conta | E-mail, senha, MFA, recuperação, logout | Erro genérico, sem enumeração de conta; sessão expirada com recuperação segura; instruções e códigos de recuperação |
| Dashboard | Eventos próximos, novos leads e agenda do mês, atalhos + evento/+ mídia/+ pacote | Indicadores reais e úteis, não métricas decorativas; vazio “Nenhum evento registrado”; link para cada ação |
| Agenda e eventos | Calendário mês/semana + lista, formulário, bloqueio, confirmar/cancelar | Campos privados, conflito antes de confirmação, buffers, edição/cancelamento com motivo; histórico; alternativa lista no celular |
| Catálogo | Tabela/card, buscas, status, filtros, duplicar como rascunho, ordenação, edição, prévia | Preço BRL, capacidade >0, tutoras >0 quando definido; preço oculto por padrão; atividade vinculada independentemente; retirar sem apagar histórico |
| Galeria | Biblioteca, álbuns, filtros por pendência, upload múltiplo limitado, capa e legenda | Formato/tamanho, progresso, autorização e origem, preview, EXIF removido, retirada; não publicar sem evidência |
| Orçamentos | Filtros novos/em atendimento/proposta/convertidos/encerrados, detalhe, notas, copiar/abrir WhatsApp, converter | Ação de status auditada, idempotência; dados adultos; não enviar automaticamente; arquivar conforme política |
| Conteúdo | Hero, história, categorias, equipe, FAQ, depoimentos, contatos; editor estruturado | Rascunho + prévia; texto e mídia verificados; limite de caracteres, ordem; sem scripts/HTML arbitrário |
| Configurações | Nome, contatos, cidade/região, visibilidade preço, horários, equipes/recursos, fuso, preferências, conta | Confirmações em mudanças críticas; validações de horário e capacidade; usuário autorizado; estado não configurado bloqueia promessa pública |

**Detalhe da agenda administrativa:** permitir criar evento particular sem lead, alterar horário/pacote, consultar conflito e visualizar razão (pessoa, equipe ou recurso ocupado). Se alterar evento confirmado e novo intervalo conflitar, manter versão anterior e pedir resolução. Cancelar exige confirmação; status realizado preserva dados pelo prazo definido. Próximos eventos públicos usam módulo de publicação separado; não compartilhar dados particulares.

**Fluxo de edição:** rascunho → salvar → prévia → publicar. Para configurações operacionais imediatas, “Salvar alterações” com explicação do efeito na agenda. Avisar sobre edição não salva. Data de última edição e autor nos detalhes. Botões “Cancelar” e “Salvar” inequívocos; evitar ícones sozinhos. Ajuda contextual junto a campos complexos, manual de 1 página e treinamento com tarefas reais.

**Estados administrativos:** sem dados (atalho criar), buscando (skeleton estável), sem resultado (limpar filtros), inválido (erro associado ao campo e resumo), salvando (ação desabilitada), sucesso (mensagem de estado, sem modal desnecessário), falha (preservar rascunho), conflito (explicar, não sobrescrever), acesso negado (sem conteúdo privado), sessão expirada (login novamente). Estados de autorização: pendente, válida, retirada, vencida quando aplicável; filtragem rápida.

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
| action.primary | #B82F40 | CTA com texto branco (contraste ~5,97:1) |
| action.hover | #A72F43 | Hover/pressed com branco (~6,71:1) |
| action.whatsapp | #21634D | Ação de WhatsApp com texto branco (7,10:1). Compartilha o verde-base com sucesso, com token semântico próprio |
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
| focus.ring | #4259A4 | Anel 3px + offset 2px, verificar fundo; ~6,46:1 sobre creme |
| status.success | #21634D / #DDF4E7 | Disponível/sucesso (~6,15:1) |
| status.warning | #805410 / #FFF0CA | Limitada/atenção (~5,81:1) |
| status.danger | #963344 / #FFE0E5 | Indisponível/erro (~5,97:1) |
| status.unknown | #53616D / #F0F3F4 | A consultar (5,71:1) |
| status.disabled | #5F6972 / #E7E7E7 | Inativo (4,53:1), com rótulo na prévia |

**Decisão de acessibilidade:** branco sobre coral original tem aproximadamente 3,14:1; #24343D sobre coral 4,09:1. Essas duas razões atendem ao mínimo de 3:1 para texto grande. O logotipo pode preservar a composição original e as ações com rótulo usam coral escuro. Validar todos os pares/estados e fundos de imagens, inclusive focus e disabled. As oito superfícies claras dão contraste de 5,09:1 a 6,57:1 ao anel de foco e de 4,93:1 a 6,37:1 ao texto secundário. `border.control` tem 3,73:1 sobre creme e 3,80:1 sobre branco. O texto desabilitado de referência (#606A73) mediu 4,46:1 sobre #E7E7E7. A C02-T01 usa #5F6972 para atingir 4,5:1 e manter o mesmo fundo. Os pastéis foram derivados das referências aprovadas.

### 16.2 Tipografia e escala

- **Baloo 2** para títulos, pesos 600 e 700. WOFF2 variável latino do Google Fonts, versão de distribuição v23 (33.188 bytes), com fallback Trebuchet MS e fontes do sistema. [Binário distribuído pelo Google Fonts](https://fonts.gstatic.com/s/baloo2/v23/wXKrE3kTposypRyd51jcAA.woff2) · [SIL Open Font License 1.1, com atribuição aos autores](../../src/app/fonts/OFL-Baloo-2.txt).
- **Nunito Sans** para texto, pesos 400, 600 e 700. WOFF2 variável latino do Google Fonts, versão de distribuição v19 (31.076 bytes), com fallback para fontes do sistema. [Binário distribuído pelo Google Fonts](https://fonts.gstatic.com/s/nunitosans/v19/pe0TMImSLYBIv1o4X1M8ce2xCx3yop4tQpF_MeTm0lfGWVpNn64CL7U8upHZIbMV51Q42ptCp7t1R-s.woff2) · [SIL Open Font License 1.1, com atribuição aos autores](../../src/app/fonts/OFL-Nunito-Sans.txt).

Os dois arquivos incluem o alfabeto latino com os acentos do português. O CSS os serve localmente com `font-display: swap`. A rota raiz provisória usa a fonte do sistema. O logotipo depende do original autorizado. Marykate e Handelson dependem de licença web.

| Estilo | Desktop / mobile (px) | Entrelinha / peso |
|---|---|---|
| Display hero | 56–64 / 36–40 | 1,12 / 700 |
| H1 interno | 44–48 / 32–36 | 1,15 / 700 |
| H2 | 36 / 28 | 1,20 / 700 |
| H3 | 24 / 22 | 1,25 / 600 |
| Corpo destaque | 18 / 18 | 1,55 / 400–600 |
| Corpo | 16 / 16 | 1,55 / 400 |
| UI/rótulo | 14 / 14 | 1,45 / 600 |
| Auxiliar | 14 / 14 | 1,40 / 400 |

A escala dos títulos usa `clamp()` com `rem` e `vw`. Texto, UI e auxiliar usam `rem` com entrelinhas sem unidade. Não reduzir campos de formulário abaixo de 16px no celular; largura de linha ideal ~45–75 caracteres. Um H1 por página, hierarquia sem saltos arbitrários. Letras maiúsculas só para pequenas etiquetas.

### 16.3 Layout e espaçamento

Base 4px; escala 4/8/12/16/20/24/32/40/48/64/80/96. Margem mobile 16–20, tablet 32, desktop 48–80. Container máx. 1200–1280; fundo decorativo pode sangrar sem overflow. Grid 4 colunas mobile (gap 12–16), 8 tablet (gap 20–24), 12 desktop (gap 24). Breakpoints sugeridos 640, 768, 1024, 1280; validar por conteúdo, incluindo 320 e 390, tablet 768 e desktop 1440. Seções 48–64 mobile e 72–96 desktop; cards padding 16–24. Formulários 640–720 max. Admin largura flexível, sidebar 232–256 quando couber; drawer abaixo de 1024.

Raios 8 (inputs), 12 (botões), 16/24 (cards), 32 (containers), pill só chips. Moldura orgânica foto ilustrativa, não para textos/campos. Sombras: leve `0 4px 16px rgba(36,52,61,.08)`, elevada `0 8px 24px rgba(36,52,61,.12)`; evitar sombra forte. Bordas controles 1–2px com contraste. Foco 3px e offset; não remover outline.

**Implementação C02-T01.** A base de espaçamento do Tailwind é 0,25 rem. A escala recomendada equivale aos multiplicadores 1/2/3/4/5/6/8/10/12/16/20/24. `layout-content` limita a largura a 80 rem e aplica margens responsivas de 16–20 px, 32 px e 48–80 px nas faixas mobile, tablet e desktop. Os intervalos entre seções usam `clamp()` em 48–64 px no mobile e 72–96 px no desktop. Os breakpoints do Tailwind são usados conforme o conteúdo. O anel tem 3 px com offset de 2 px.

**Movimento.** O CSS define instantâneo 0 ms, rápido 120 ms, base 180 ms, médio 240 ms, revelação 350 ms e decorativo 700–900 ms. As curvas são `cubic-bezier(.2,.75,.25,1)` e `cubic-bezier(.4,0,.2,1)`. Em `prefers-reduced-motion: reduce`, os tokens de duração passam a 0 ms. A prévia usa apenas transição de cor na demonstração nativa de foco e hover. [Planejamento de movimento](../design/design-system.md).

**Prévia.** Execute `npm run dev` e abra [a prévia local](http://127.0.0.1:3000/design-system). A rota tem `noindex, nofollow` e responde 404 no servidor de produção. O [controle de desenvolvimento](controle-de-desenvolvimento.md#c02-t01--fundamentos-visuais-do-design-system) registra as medições e a homologação pendente. O [Design System](../design/design-system.md) inclui as referências de uso. Os componentes, formulários, estruturas de navegação e a avaliação de acessibilidade e peso da vitrine ficam para as etapas que os implementarem.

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

**Tokens de movimento:** instant 0; fast 120ms; base 180ms; medium 240ms; reveal 350ms; decorative 700–900ms; easing-out `cubic-bezier(.2,.75,.25,1)`; easing-in-out `.4,0,.2,1`. Movimento reduzido: deslocamentos e loops desligados, estados instantâneos, informação preservada. Usar CSS e SVG primeiro, Motion apenas quando componente precisa de estado/transição; GSAP/Lottie não necessários no MVP. Pausar animações fora da viewport; evitar animações em largura/altura de múltiplos elementos, filtros pesados, listeners contínuos e dependência da rolagem. Se movimento automático durar mais de 5s, fornecer pausa quando aplicável ou evitar. Decoração não pode atrasar LCP ou CTA.

## 18. Arquitetura técnica

### 18.1 Alternativas e decisão

| Camada | Alternativas | Recomendação / motivo |
|---|---|---|
| Frontend | React SPA; Next.js; Astro | Next.js + React + TypeScript: páginas públicas pré-renderizadas e admin interativo numa base; SPA pura exige atenção extra a SEO, Astro é ótima alternativa para vitrine quase estática, mas agenda/painel favorecem integração Next |
| Estilos | Tailwind; CSS Modules; biblioteca visual completa | Tailwind + tokens CSS + componentes próprios/acessíveis; CSS Modules também válido. Evitar template visual infantil pronto |
| Backend | Next Route Handlers/server; API separada Node/Nest; Supabase Edge | Camada servidor Next e/ou Supabase Edge Functions para validação e leads; Postgres transacional para conflitos. Sem servidor dedicado ou microserviços; definir responsabilidades sem duplicação |
| Dados | PostgreSQL; Firebase/Firestore; SQLite | PostgreSQL relacional (Supabase) por atividades N:N, eventos intervalares, integridade e RLS. Firestore exigiria denormalização/conflitos mais complexos; SQLite local não é ideal para múltiplos acessos em serverless |
| Auth | Supabase Auth; Auth.js + provedor; solução própria | Supabase Auth, convite administrativo, MFA e recuperação, sem autenticação própria |
| Mídia | Supabase Storage; S3/R2; Cloudinary | Storage com buckets privados, versões web otimizadas e acesso controlado; Cloudinary/R2 podem ser avaliados se volumes justificarem; vídeos V2 com serviço de streaming ou arquivos curtos otimizados |
| CMS | WordPress/Strapi/Sanity/Directus; admin próprio | Admin próprio mínimo sobre o mesmo banco, porque agenda, leads e aprovação de mídias são fluxos específicos. CMS headless acelera edição editorial, mas adiciona conta, custo e integração; WordPress pode ser opção de vitrine simplificada sem agenda customizada |
| Animações | CSS/SVG, Motion, GSAP, Lottie | CSS/SVG primeiro, Motion pontual; GSAP para coreografias complexas e Lottie apenas se aprovado, não acumular bibliotecas |
| Hospedagem/CDN | Cloudflare Workers/Static Assets, Netlify Free, Vercel Pro | Avaliar opções gratuitas adequadas ao uso comercial primeiro; Vercel Pro como alternativa paga. Validar compatibilidade Next.js, cotas e termos. Vercel Hobby não permite uso comercial; VPS não prevista |
| Observabilidade | Logs provedor, Sentry, uptime externo | Logs estruturados sem PII, alerta de falha de envio e uptime; Sentry opcional com scrubbing; painel de custos |
| Analytics | Agregado próprio, Plausible/Matomo, GA4 | Preferir métricas agregadas minimizadas, sem identificadores de criança, sem pixel publicitário inicial; validar base legal e cookies antes de ativar terceiros |

**Fundação local [C]:** a C01-T01 usa Next.js App Router com React, TypeScript estrito e Tailwind CSS. A rota `/` serve uma página temporária com `noindex`. A CI do PR #1 foi aprovada e a fundação foi homologada e integrada à main em 28/11/2026. Veja as [versões e decisões técnicas](../arquitetura/tecnica.md#fundação-local-c01-t01) e as [evidências](controle-de-desenvolvimento.md).

**Arquitetura de produto [R]:** tokens CSS, componentes próprios, CSS/SVG com Motion seletivo, Supabase (PostgreSQL/Auth/Storage/Edge Functions) e ambientes dev/preview/produção. Hospedagem comercial a validar na etapa final. Um repositório modular, sem microserviços.

### 18.2 Fluxo de arquitetura previsto para o produto

```text
Visitante (Instagram / busca)
  → CDN / Next.js (HTML público + imagens)
       → leitura de projeções públicas publicadas (sem PII)
       → endpoint agenda agregada (dia/estado)
       → POST orçamento (validação, rate limit, idempotência)
          → PostgreSQL: lead privado → notificação administrativa
       → link WhatsApp (apenas acionado pelo visitante)

Proprietária → /admin → Supabase Auth + MFA
  → servidor Next com checagem de papel e sessão
  → Postgres privado / RLS + transação de agenda
  → Storage privado → processamento / aprovação → derivado web
  → invalidação seletiva de cache público

Operação: CI → testes → preview protegido → produção → logs/alertas/backups
```

Páginas estáveis pré-renderizadas/ISR conforme política de cache; agenda e leads não dependem de build. Publicação invalida cache do catálogo; retirada de mídia exige revogação e expurgo, inclusive CDN, não esperar TTL longo. Renderizar preços somente após projeção aprovada; não escondê-los apenas com CSS. Administração sem cache compartilhado, cookies seguros HttpOnly quando aplicável, autorização em cada operação. API pública só campos necessários; sem endpoints de consulta de leads por protocolo. Usar RLS em tabelas expostas e grants mínimos; views devem respeitar RLS ou ser protegidas e retornar projeções deliberadas; não usar user_metadata editável para permissões. Service role/secrets só servidor com escopo estrito. Operações privilegiadas auditadas. Testar anônimo e autenticado sem papel admin, inclusive acesso direto a endpoints e storage.

**Mídia:** upload privado com limites iniciais sugeridos 10MB foto e 50MB vídeo (V2; rever), validar assinatura/MIME e extensão, rejeitar executáveis e SVG não confiável, remover EXIF inclusive GPS, gerar derivados WebP/AVIF + fallback, tamanhos responsivos e miniaturas. Originais e provas de autorização privados; para mídias de menores, preferir proxy/URL assinada curta ou mecanismo revogável, cache controlado; não publicar objeto original em bucket público. Publicação só após validação. Revogação impede novas entregas e expurga cache possível; URLs já copiadas fora do controle não são garantidas. Vídeo com poster, controles e legendas quando necessárias, play explícito. Não hospedar PDF de 164MB como experiência principal.

**SEO e qualidade:** sitemap XML só publicado, metadados e OG para cada pacote sem preço oculto, LocalBusiness/Service quando dados reais permitirem, sem avaliações fabricadas, canonical, 301 em slugs renomeados, Search Console e robots (admin noindex não substitui segurança). Imagens com width/height, prioridade apenas hero, lazy abaixo da dobra. Testar mobile em rede limitada, Lighthouse e métricas reais. Monitorar erros de formulário, conflito, publicação, cache e recuperação. Eventos analytics `view_package`, `compare_start`, `date_select`, `quote_submit_success`, `whatsapp_click` com identificadores de catálogo e estado genérico, nunca nome, telefone, observação, dia de festa identificável ou payload inteiro.

**Operação:** ambientes isolados, sem replicar PII real para preview; variáveis e segredos gerenciados, acesso por proprietário, contas de infraestrutura em nome da empresa, MFA, migrações versionadas, revisão/CI, política de atualização de dependências. Backups diários do banco conforme plano; no Free, exportações seguras externas programadas e verificadas. Cópias de arquivos separadas (backup de banco não cobre objetos), criptografia e teste de recuperação. Definir retenção e destino com proprietária; excluir dados também de cópias ao expirar o ciclo, respeitando obrigações. Monitorar gastos e alertas. Rever custo antes de acrescentar vídeo/ambiente pago adicional.

## 19. Modelagem inicial do banco de dados (conceitual, sem SQL)

Usar UUID, `created_at`, `updated_at`, status e trilha de autoria quando pertinente. P = projeção pública de conteúdo publicado; R = restrito/admin; S = arquivo/documento sensível, acesso mais limitado. Entidades em inglês apenas como sugestão de nomenclatura. Valores nulos representam desconhecido, nunca 0 fictício.

| Entidade | Atributos-chave | Relações e regras | Visibilidade |
|---|---|---|---|
| admin_profiles | user_id (Auth), display_name, role, active | 1:1 usuário Auth; papel controlado servidor; owner/editor futuro | R |
| catalog_items | id, type (traditional/thematic/standalone), slug, name, description, min/max_children nullable, tutors_required nullable, duration_min nullable, price_cents nullable, show_price, indication, conditions, status, sort | Unifica pacote/serviço mantendo tipo; 1:N versões/mídias, N:N atividades; preços só na projeção se permitido | R + P |
| activities | id, category_id, name, description, kind (activity/game), status | N:N itens, não presumir equivalências | R + P |
| catalog_item_activities | item_id, activity_id, quantity_note, inclusion_note, sort | PK composta, especificidades de cada pacote | R + P |
| categories | id, scope (catalog/media), slug, title, sort, status | 1:N atividades; N:N mídias se necessário | R + P |
| quote_requests | id, protocol, adult_name, phone, city, event_type, requested_date nullable, time_preference, children_count nullable, age_band nullable, item_id nullable, notes, status, source, idempotency_key, created_at | N:1 item opcional, 1:N interações, 0:N eventos conforme regra; PII privada | R |
| quote_history | id, quote_id, status_from/to, note, actor_id, timestamp | N:1 lead; auditoria de atendimento | R |
| teams / resources | id, label, kind (team/tutor/equipment), capacity, active | Recursos exclusivos ou capacidade; membros/equipamentos conforme operação | R |
| resource_members | team_id, resource_id | N:N se alocar tutoras individualmente; evitar contar a mesma pessoa duas vezes | R |
| availability_rules | id, resource_id nullable, weekday, start_local, end_local, timezone, effective_from/to | Horários recorrentes, janelas e exceções; fonte de cálculo | R |
| availability_blocks | id, resource_id nullable, start_at, end_at, reason, created_by | Bloqueio geral ou recurso; conflito com evento confirmado deve ser resolvido | R |
| events | id, quote_id nullable, item_id nullable, package_snapshot, agreed_price_cents nullable, status, start_at/end_at, buffer_before/after, adult_name/contact, location_private, children_count, notes | N:1 lead/item; N:N recursos; snapshot histórico; não expor anônimo | R |
| event_resources | event_id, resource_id, units, interval_start/end | N:N; restrições e transação anti-concorrência; checar capacidade e membros sobrepostos | R |
| public_availability | day, scope/item opcional, status, generated_at, expires_at | Projeção/resultado derivado, sem ligação pública com evento individual; recomputar/invalidate | P |
| public_events | id, title, summary, public_location, start_at, end_at, status | Objeto editorial separado, somente evento público aprovado | R + P |
| albums | id, title, slug, description, cover_media_id, status, sort | N:N mídia via album_media; capa aprovada | R + P |
| media | id, type, storage_key_private, derivative_key, mime, width/height, duration, alt, caption, origin, rights_state, publication_state | 1:N consentimentos; N:N álbum/categorias/catálogo; apenas derivado autorizado | R + P filtrada |
| media_authorizations | id, media_id, guardian_authorization_ref, scope, purpose, legal_basis, status, granted_at, expires_at nullable, withdrawn_at, evidence_key | Uma mídia pode exigir várias autorizações; todas necessárias válidas; prova privada, minimizar identificação | S |
| album_media / catalog_media / media_categories | respectivos IDs + sort/role | Junções N:N; consistência de publicação | R + P filtrada |
| team_members_public | id, display_name, role_label, approved_bio, approved_media_id, status, sort | Separado de recursos operacionais e usuários; nenhum dado pessoal desnecessário | R + P |
| testimonials | id, approved_name, quote_text, source_private, authorization_ref, approved_at, status | Só texto real autorizado, origem e evidência não públicas | R + P filtrada |
| faqs | id, question, answer, status, sort | Resposta aprovada, sem pendências publicadas | R + P |
| site_content | id, section_key, title, body_structured, media_id nullable, status, revision | Seções estruturadas, preview e revisão; sanitização | R + P |
| site_settings | brand/contact/social, region, price_visibility, timezone, agenda_config, privacy_version, flags | Separar settings públicos/privados; segredos fora do DB de conteúdo | R + P filtrada |
| audit_log | id, actor, action, entity_type/id, occurred_at, change_summary | Append-only para app, acesso restrito; sem cópia de dados sensíveis | R |
| privacy_requests | id, contact, type, received_at, status, resolved_at, evidence_private | Solicitações de acesso/retirada/exclusão; acesso limitado | S |

**Diagrama lógico resumido:** Admin → cria/edita → Catálogo ↔ Atividades; Lead → Evento ↔ Recursos; Recursos → Regras/Bloqueios; Evento/Regras/Bloqueios → Disponibilidade agregada; Mídia ↔ Álbum/Catálogo/Categoria; Mídia → Autorizações; Conteúdo/Equipe/Depoimentos/FAQ → Projeções publicadas. RLS/ACL por papel e estado, não só autenticação. Índices em slug/status, datas/status e intervalos de recursos, lead status/data. Integridade: capacidade min ≤ max, duração positiva, fim > início, preço não negativo, unicidade de slug/protocolo/idempotência, FKs; arquivamento em vez de cascata de exclusão de histórico. Proteção transacional de agenda e histórico de preço; políticas de retenção e exclusão testadas. A modelagem é inicial e deve ser revisada com operação real antes de migrações.

## 20. Definição do MVP e evoluções

| Fase | Inclui | Não inclui / critério de promoção |
|---|---|---|
| MVP (P0) | Home, catálogo completo aprovado, comparação simples, galeria de fotos, agenda consultiva com estados agregados, orçamento registrado + WhatsApp, FAQ/contato/privacidade; painel login/MFA, dashboard, eventos, catálogo, mídias/autorização, conteúdo, leads, configurações, backups e testes | Sem pagamento/reserva instantânea. Depoimentos e eventos públicos somente se reais e aprovados; se agenda ainda não confiável, publicar estado a consultar, ativar disponibilidade após teste operacional |
| V2 (P1) | Recomendador, vídeos curtos, campanhas sazonais, álbuns mais ricos, consulta de experiências personalizadas, relatórios agregados, perfis admin se necessário | Liberar após 30–60 dias de dados de uso, manutenção estável e aprovação de custo/direitos |
| Futuro (P2) | Mascote, animações elaboradas, integração calendário externo, automações e conteúdo por categoria se necessário | Somente se problema demonstrado e custo justificado |
| Não recomendado agora | E-commerce, pagamento online, login de clientes/crianças, chat IA, CRM complexo, marketplace, jogo, coleta de dados infantis, feed social autoembed | Não resolve gargalo prioritário e eleva privacidade/manutenção; reavaliar apenas com evidências |

**Plano de corte se orçamento limitado:** primeiro home/catálogo/WhatsApp + painel editorial básico; segundo agenda e leads antes de chamar o produto de MVP completo. Não lançar calendário com disponibilidade enganosa. Simplificar comparação para fatos principais e expandir atividades depois, preservando dados corretos nas páginas. Não cortar segurança, autorização ou acessibilidade.

## 21. Roadmap de desenvolvimento

Estimativa em esforço, não promessa de calendário. Dependências entre etapas permitem sobreposição com aprovação. Cada etapa tem responsável sugerido: PO (produto/proprietária), UX (design), DEV (engenharia), QA (qualidade). Handoff usa o prompt separado. Todos os gates devem registrar decisões.

| Etapa | Objetivo/tarefas | Dependência | Entregável / critério de conclusão |
|---|---|---|---|
| 1 Descoberta (PO) | Entrevistas, validar oferta, agenda, preços, mídia, operação e público | Fontes | Ata + respostas bloqueantes aprovadas |
| 2 Planejamento (PO) | Priorizar RF/RNF, escopo e métricas | 1 | Documento mestre versionado e MVP aprovado |
| 3 Arquitetura de informação (UX) | Sitemap, inventário, conteúdo e fluxos | 1–2 | Navegação validada em tarefas |
| 4 UX/wireframes (UX) | Desktop/mobile, formulários, admin, estados | 3 | Fluxos de baixa fidelidade e teste formativo |
| 5 Direção artística (UX) | Moodboard A/B/C, logo original, seleção de ativos | 1, 3 | Conceito e licenças aprovados |
| 6 Design system (UX) | Tokens, componentes, variantes, contraste | 4–5 | Biblioteca Figma organizada e testada |
| 7 Alta fidelidade (UX) | Páginas públicas e admin, estados, conteúdo real aprovado | 6 | Frames desktop/mobile e tablet crítico, revisão proprietária |
| 8 Protótipo (UX/QA) | Conectar jornada, simular erros/conflitos, testar | 7 | Protótipo navegável + registro de feedback e ajustes |
| 9 Frontend (DEV) | Shell, componentes, páginas, responsividade e motion | 6–8 | Build, testes visuais e a11y; sem dependência de mock para produção |
| 10 Backend (DEV) | Endpoints, autenticação, leads, cache, validação | 2, 8, 11 | Contratos e testes de autorização/erros |
| 11 Banco (DEV) | Modelo revisado, migrações, seed aprovado, RLS, transações | 1–2 | Schema testado, concorrência e acesso anônimo negado |
| 12 Admin (DEV) | CRUD, agenda, permissões, publicação, mídia, leads | 9–11 | Fluxos ponta a ponta e teste com proprietária |
| 13 Integrações (DEV) | WhatsApp, e-mail aviso, analytics minimizado, storage/CDN | 10–12 | Links/canais reais testados, nenhum envio automático de WhatsApp |
| 14 Testes (QA) | Funcional, a11y, mobile, performance, segurança, restauração | 9–13 | Checklist de aceitação P0; sem falhas críticas |
| 15 Publicação (DEV/PO) | Domínio, HTTPS, SEO, backup, treinamento, go/no-go | 14 | Aprovação, smoke test, plano rollback e contas da empresa |
| 16 Manutenção (PO/DEV) | Agenda, leads, mídia, patches, métricas, orçamento | 15 | Rotina mensal, responsável definido, revisão 30–60 dias |

**Operação pós-lançamento:** proprietária atualiza agenda a cada confirmação/cancelamento, revisa leads diariamente quando trabalha, atualiza preços antes de mudanças, valida mídias antes da publicação. Desenvolvedor revisa dependências e segurança mensalmente, verifica alertas e custos, testa restauração periodicamente (sugestão trimestral), revisa métricas e bugs. Definir SLA interno de atendimento, incidentes e retirada de conteúdo com proprietária, sem prometer prazo não acordado no site.

## 22. Estimativas de complexidade, esforço e custos

### 22.1 Esforço de desenvolvimento (intervalos estimados, não orçamento comercial)

Premissas: pequeno negócio, 15 itens iniciais, uma proprietária, 1–2 desenvolvedores generalistas, designer, conteúdo pronto e aprovado, sem pagamentos, sem vídeos longos, agenda com recursos básicos. Estimativa em pessoa-hora; revisão após descoberta, protótipo e regra real de simultaneidade. Não inclui fotografia, ilustração sob encomenda, jurídico ou copy extensa além do conteúdo básico.

| Frente | Complexidade | Horas estimadas |
|---|---|---:|
| Descoberta, requisitos e IA | Média | 24–40 |
| UX, direção, design system, alta fidelidade e protótipo | Alta | 70–120 |
| Frontend público, responsivo, catálogo, galeria, comparação, motion | Alta | 70–120 |
| Banco, auth, backend, RLS e leads | Alta | 55–90 |
| Agenda pública/privada e conflitos transacionais | Alta | 45–80 |
| Admin catálogo/conteúdo/mídia/leads/configurações | Alta | 65–110 |
| Integrações, SEO, performance e observabilidade | Média | 20–40 |
| QA, acessibilidade, segurança, publicação e treinamento | Alta | 40–70 |
| **Subtotal** | | **389–670** |
| Reserva de incerteza ~15% | | **58–101** |
| **Total indicativo** | | **447–771** |

Com 25–30h produtivas/semana de uma pessoa, ordem de grandeza de 15–31 semanas-pessoa; não é duração de calendário, equipe paralela e aprovações alteram o prazo. Não confundir esforço com tempo de execução. Exemplo de investimento em mão de obra, usando taxa hipotética negociável de R$ 80–150/h: aproximadamente R$ 35,8 mil–115,7 mil; não cotação de mercado. Vitrine simplificada sem agenda/CRM personalizados reduziria escopo significativamente, mas não entrega todo MVP. Se orçamento menor, fatiar como seção 20. V2 requer nova estimativa (recomendador simples ~12–24h; vídeos/consentimento ~16–40h; integração calendário ~24–60h, sujeitos a desenho e testes).

### 22.2 Infraestrutura recorrente

**Diretriz vigente (28/11/2026):** custo recorrente mínimo, domínio próprio pago por um ano pelo solicitante e serviços gratuitos quando adequados ao uso comercial e aos requisitos de qualidade. Supabase mantém-se como escolha de banco/Auth/Storage; Edge Functions e PostgreSQL podem concentrar lógica de backend sem servidor dedicado. Hospedagem final pendente de avaliação: Cloudflare Workers/Static Assets primeiro, Netlify Free como alternativa e Vercel Pro se necessário. Vercel Hobby é restrita a uso pessoal não comercial. Supabase Free é adequado para desenvolvimento e candidato para produção inicial apenas após avaliação de pausa, quotas, backups externos, restauração e risco operacional.

| Cenário | Base mensal USD, sem extras |
|---|---:|
| Desenvolvimento local/Free | US$ 0 |
| Hospedagem comercial gratuita compatível + Supabase Free, condicionada aos gates | US$ 0 |
| Hospedagem gratuita + Supabase Pro | US$ 25 |
| Vercel Pro + Supabase Free, condicionada aos gates | US$ 20 |
| Vercel Pro + Supabase Pro | US$ 45 |

Domínio, impostos, câmbio, e-mail, backups, consumo e assentos não incluídos. Não há compromisso de custo zero em produção. Validar cotas, termos, titularidade, compatibilidade, recuperação e segurança antes de lançar. Ver [infraestrutura e custos](../arquitetura/infraestrutura-e-custos.md) para limites, fontes oficiais e gatilhos de upgrade. Nenhum serviço contratado.

## 23. Riscos, segurança, privacidade e mitigação

| Risco | Impacto / probabilidade inicial | Mitigação | Dono |
|---|---|---|---|
| Uso indevido de foto de menor | Muito alto / média | Registro de autorização específica, revisão pré-publicação, metadados removidos, retirada/cache e canal de direitos; preferir fotos não identificáveis | PO + DEV |
| Exposição de agenda/endereço de festa | Muito alto / média | Projeção agregada, dados privados, RLS/grants, testes diretos de API e storage | DEV |
| Dupla reserva | Alto / média | Recursos/buffers, transação de conflito e confirmação humana; teste concorrente | DEV + PO |
| Agenda desatualizada | Alto / alta | Rotina operacional, timestamp, estado desconhecido, lembrete interno, fallback consulta | PO |
| Preço/atividade incorretos | Alto / média | Aprovação inicial, matriz literal, preço oculto default, snapshot e histórico | PO |
| Acidente ou promessa de segurança aquática | Muito alto / média | Validar regras, responsáveis, supervisão, equipamentos, idade e condições; não vender segurança garantida | PO |
| Alergias/materiais/comida | Alto / média | Confirmar produtos e políticas, contato privado específico, sem coletar saúde no formulário público; orientação operacional | PO |
| Invasão admin ou spam | Alto / média | MFA, sessão, autorização em servidor, RLS, rate limit, validação, CAPTCHA adaptativo, alertas | DEV |
| Fotos externas sem licença | Alto / média | Inventário de origem, licenças e autorização; não confundir referência e portfólio real | PO/UX |
| Animação e mídia pesadas | Médio / alta | Orçamento de peso, SVG leve, sem autoplay, reduced motion, medir em celular real | UX/DEV |
| Dependência do Instagram/WhatsApp | Médio / média | Formulário próprio, copiar contato, link oficial, galeria manual | PO/DEV |
| Custos inesperados | Médio / média | Limites de upload/uso, alertas, separar produção/dev, revisar vídeo | DEV/PO |
| Administração difícil | Alto / média | Testes com proprietária, rascunho, linguagem simples, treinamento | UX/PO |
| Perda de dados | Alto / baixa-média | Backups banco e arquivos, restauração testada, contas da empresa | DEV |

### Privacidade e LGPD — critérios para projeto, não parecer jurídico

LGPD (Lei 13.709/2018, especialmente art. 14) exige observar o melhor interesse de crianças e adolescentes. O Enunciado CD/ANPD nº 1/2023 esclarece que bases dos arts. 7º/11 podem ser utilizadas quando o melhor interesse prevalece no caso concreto; não afirmar que consentimento é a única hipótese legal em qualquer tratamento. Para exposição promocional de imagens identificáveis, adotar como política recomendada autorização específica, verificável e informada do responsável legal adequado e avaliação do melhor interesse e direitos de imagem; validar documento com assessoria jurídica. Avaliar também eventual incidência da Lei 15.211/2025 (ECA Digital) conforme público e acesso provável por menores. Não tratar este site como plataforma para crianças; não cadastrar crianças, não incentivar coleta de fotos por público infantil e não perfilar menores.

Mapear controlador, operadores, finalidades, base legal, compartilhamento (hospedagem, storage, e-mail e WhatsApp), transferências internacionais quando aplicáveis, contato para direitos, período de guarda e medidas de segurança. Formulário só para adultos e mínimo necessário. Propor retenção inicial de leads não convertidos por 6–12 meses [H], eventos conforme necessidade contratual/fiscal e evidências de autorização pelo prazo juridicamente adequado; definir com proprietária/jurídico, não tornar prazo hipótese em política publicada. Separar mídias e dados privados, oferecer canal de retirada, registrar decisão e expurgar caches/derivados. Não usar checkbox de marketing pré-marcado. Cookies não essenciais e analytics de terceiros dependem de análise de base legal, consentimento quando necessário e controles adequados. Sem publicidade comportamental infantil ou pixels de retargeting no MVP. Avisos claros para navegação ao WhatsApp/Instagram. Direito de remoção operacionalmente testado; cópias fora do controle do site não podem ser garantidas. Definir plano de incidente e avaliação de comunicação à ANPD/titulares conforme legislação aplicável.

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
| D | Proprietária aprova jornada WhatsApp + formulário opcional? Dados mínimos e comparação? | UX e captação |
| O | Orçamento de infraestrutura/manutenção e titularidade das contas, domínio e acesso? | Stack e custo |
| O | Necessidade de segundo admin, calendário externo, vídeos, relatórios e campanhas? | V2 |

**Workshop recomendado:** primeiro validar catálogo, condições de segurança e operação de agenda; depois direitos de imagens e conteúdo; em seguida revisar wireframes, conceito artístico e custos. Registrar resposta, data, responsável e decisão. Não publicar conteúdo pendente como fato. Se faltar autorização de fotos, usar ilustrações e materiais sem identificação; se faltar política de agenda, mostrar consulta.

## 25. Critérios de aceitação (MVP)

Testes de aceite devem ser reproduzíveis; evidências com dados fictícios e sem fotos reais de menores em ambiente de teste. A C01-T01 aplica RNF01–04, RNF07–08 e RNF11–13 à fundação local e cobre parcialmente AC17, AC19, AC20 e AC21. Os [critérios F01–F06](prompts/ciclo-01-fundacao.md#5-critérios-de-aceite-específicos-c01-t01) são específicos da tarefa. A C02-T01 aplica RNF01–04, RNF06 e RNF11 aos fundamentos visuais, com cobertura parcial de AC17 e AC18. Os aceites do MVP permanecem pendentes.

| ID / requisitos | Dado / quando | Então |
|---|---|---|
| AC01 RF01–03 | Visitante em 390px, vindo da bio | Entende recreação, vê CTA, chega a detalhe de pacote sem cadastro; sem rolagem horizontal |
| AC02 RF02–04 | 5 tradicionais, 2 temáticas, 8 avulsos aprovados | Todos acessíveis no catálogo; fatos e matriz correspondem às fontes validadas; comparar 2–3, não presume cumulatividade |
| AC03 RF03/14 | Preço oculto global ou por item | Nenhum valor aparece em HTML, API pública, OG ou dados estruturados; “Consulte o valor”; admin mantém preço |
| AC04 RF05/15 | Upload sem autorização necessária | Publicar bloqueado; upload privado, sem URL anônima; após aprovação exibe só derivado adequado |
| AC05 RF05/15 | Retirar mídia publicada | Não aparece em lista/álbum/hero; novas entregas bloqueadas, cache expurgado conforme estratégia, ação registrada |
| AC06 RF06/13/18 | Agenda sem configuração ou falha | Estado a consultar e contato, nunca “livre”; dias passados não consultáveis; sem PII em resposta |
| AC07 RF06/13 | 2 eventos em horários não sobrepostos, recurso suficiente | Ambos confirmáveis; calendário agregado atualizado; evento particular não aparece com título/local |
| AC08 RF13 | 2 confirmações concorrentes para recurso único e intervalo sobreposto | No máximo uma confirmação; outra recebe conflito; nenhum estado parcial |
| AC09 RF13 | Cancelar evento confirmado | Libera recursos conforme regra; preserva histórico e invalida disponibilidade |
| AC10 RF07/08 | Formulário alternativo válido com data/pacote | Lead privado gravado uma vez, protocolo exibido, mensagem “não é reserva”; WhatsApp destacado e contextualizado |
| AC11 RF07 | Rede falha ou envio duplo | Não inventa protocolo; preserva campos, retry idempotente, alternativa WhatsApp |
| AC12 RF08 | WhatsApp não abre no navegador interno | Link alternativo/cópia da mensagem, sem afirmar envio; telefone oficial validado |
| AC13 RF09/10/16 | FAQ/depoimento não aprovado | Não aparece no site; história sem credenciais inventadas; privacidade/direitos disponíveis |
| AC14 RF11–19 | Anônimo ou autenticado sem papel admin tenta rota/API/storage | Acesso negado, sem PII; testes também de URL direta/alteração de ID; login e MFA funcionam |
| AC15 RF12/14/16 | Proprietária edita preço, texto e horário | Consegue salvar, pré-visualizar e publicar sem código; mensagens claras, atualização no site |
| AC16 RF17/20 | Lead novo e notificação falha | Lead aparece no dashboard, erro registrado; atendimento e conversão manual; não duplica evento |
| AC17 RNF01–04 | Teclado, leitor, zoom 200%, 320px, reduced motion | Navegação, modal, calendário e formulário funcionam; foco visível/restaurado, contraste e rótulos, sem movimento não essencial |
| AC18 RNF05–06 | Home no mobile com rede limitada | Imagens dimensionadas, sem autoplay, orçamento de peso medido; metas de laboratório e monitoramento real configurado |
| AC19 RNF07–10 | Testes de segurança e restauração | Sem falhas críticas de acesso/spam; backup banco + mídia restaura em ambiente seguro; alertas sem PII |
| AC20 RNF12 | Busca, sitemap e links de compartilhamento | Só publicados indexáveis; admin fora de índice; SEO não inventa localização/avaliação |
| AC21 RNF13 | Campos inválidos, sessão expirada, vazio e erro | Mensagem por campo, sem perda de dados indevida, login seguro, nenhum falso sucesso |

Gate de lançamento: P0 e testes AC01–21 aprovados (módulos condicionais testados ocultos), sem bugs críticos ou vazamentos, conteúdo validado, proprietária treinada, domínio/contas sob controle da empresa, backup/rollback ensaiados. Documentar exceções não críticas, responsável e prazo de correção.

## 26. Checklist geral do projeto

- [ ] Aprovar documento, MVP, responsabilidades e orçamento de infraestrutura.
- [ ] Confirmar dados comerciais, catálogo e discrepâncias; preços e regras de exibição.
- [ ] Validar segurança aquática, idade, materiais, alergias, condições, contratação e deslocamento.
- [ ] Confirmar agenda, capacidade simultânea, buffers, equipes, horários e regra de confirmação.
- [ ] Obter logo original, licenças, fotos próprias e autorizações; inventário de mídias.
- [ ] Definir bases legais, aviso LGPD, política de imagem/retirada, retenção e contatos.
- [ ] Aprovar sitemap, jornadas e wireframes públicos/admin; testar com adultos.
- [ ] Aprovar direção artística, paleta/contraste, fontes e nível de movimento.
- [ ] Montar design system, variantes, estados e protótipo Figma desktop/mobile.
- [ ] Revisar protótipo com proprietária e incorporar feedback; congelar escopo MVP.
- [ ] Confirmar stack, domínio, contas, titularidade e ambientes; estimar após descoberta.
- [ ] Implementar modelo de dados, migrações, auth/MFA e políticas de acesso.
- [ ] Desenvolver público e admin com dados aprovados; validar projeções de preço/agenda.
- [ ] Implementar leads, notificação, links WhatsApp, regras transacionais e fallback.
- [ ] Implementar galeria com autorização, retirada, otimização e cache revogável.
- [ ] Testar funcionalidades e concorrência, segurança, privacidade, a11y e performance.
- [ ] Configurar SEO, analytics minimizado, observabilidade, alertas e backups de banco/arquivos.
- [ ] Testar recuperação, rollback e retirada de mídia; revisar checklist de aceitação.
- [ ] Treinar proprietária, publicar após aprovação, smoke test e monitoramento.
- [ ] Revisar métricas e operação em 30–60 dias; decidir V2 por evidências.

---

## Anexo A — Referências externas e fontes do projeto

Fontes primárias: `Colorful Cute Illustrative Portfolio Presentation.pdf` (p. 1–25), `Perfil-do-instagram.txt`, `figma-do-projeto.txt`, `instagram-1.png`, `intagram-2.png`, `intagram-3.png`, `intagram-4.png`, `Texto colado.txt`. Consulta ao Figma em 27/11/2026: página única Page 1 sem frames; Instagram ao vivo indisponível para inspeção, análise baseada nas quatro capturas. Valores do portfólio não foram confirmados com a empresa. Fontes originais e capturas não foram republicadas neste documento para evitar replicação desnecessária de imagens de menores.

Referências públicas consultadas em 27/11/2026 (para critérios técnicos e legais, não para informações comerciais):
- W3C, WCAG 2.2 — https://www.w3.org/TR/WCAG22/
- Google, Web Vitals — https://web.dev/articles/vitals
- LGPD, Lei 13.709/2018 — https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm
- Enunciado CD/ANPD nº 1/2023 — https://bibliotecadigital.mj.gov.br/handle/1/10215
- Lei 15.211/2025 — https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/l15211.htm
- Vercel Pricing — https://vercel.com/pricing e https://vercel.com/docs/plans/hobby
- Supabase Pricing — https://supabase.com/pricing
- Supabase Security — https://supabase.com/docs/guides/security/product-security (referência para fase de implementação)

## Anexo B — Registro de decisões propostas

D01: vitrine, não e-commerce. D02: mobile-first e WhatsApp com formulário opcional. D03: agenda indicativa e confirmação humana. D04: scrapbook com disciplina de grid. D05: logo preservado, ação coral escuro acessível. D06: conteúdo publicado só após aprovação; preço oculto default. D07: painel próprio mínimo, Next/Supabase; hospedagem comercial a validar conforme diretriz de menor custo (D18–D20). D08: sem feed automático, vídeo e mascote no MVP. D09: mídia de menores com política específica e retirada; sem analytics invasivo. D10: catálogo explícito, não cumulativo. Todas sujeitas à validação; nenhuma alteração foi realizada no Figma nem em serviços de infraestrutura. Este é o documento de referência para o design e não substitui validação comercial, jurídica ou técnica durante o desenvolvimento.
