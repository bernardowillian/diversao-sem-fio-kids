# Sitemap, jornadas e fluxos do sistema

> Diretriz vigente (D22): WhatsApp é o canal principal de contato, orçamento e negociação. CTAs de orçamento levam diretamente à conversa com mensagem contextualizada e editável, sem exigir cadastro, formulário ou gravação de lead; não enviar mensagens automaticamente. Formulário registrado permanece alternativa opcional para quem preferir retorno da equipe, com WhatsApp destacado antes e depois. O painel organiza leads de formulário e permite registro manual de contatos recebidos pelo WhatsApp, notas/status e conversão manual em evento; não é chat, CRM complexo, checkout nem negociação dentro do site. Clique no WhatsApp não prova envio ou contratação. Não incluir PII de crianças, telefone do responsável ou observações privadas em URLs/analytics. O número da empresa precisa ser validado. Disponibilidade é indicativa; confirmação humana.


> Extratos do [documento mestre vigente](../planejamento/documento-mestre.md), preservados para consulta temática. O documento mestre e as decisões posteriores são as referências normativas; hipóteses e pendências não são regras comerciais aprovadas. Os sete fluxos do [briefing original](prompt-design-original.md) servem de especificação; não é necessário conectá-los integralmente no Figma. Testá-los no sistema real.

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
