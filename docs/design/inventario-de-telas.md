# Inventário de telas — 28/11/2026

21/42 pranchas produzidas e aprovadas visualmente pelo solicitante; 10/42 importadas no Figma conforme confirmação. As 11 do lote público foram aprovadas, mas a importação ainda não foi confirmada. As 21 restantes são planejadas. A numeração identifica pranchas, não rotas exclusivas. Rotas seguem o sitemap do documento mestre; estados e modais não exigem rotas novas. Nenhuma tela foi implementada em produção.

| Nº | Tela | Referência HTML | Rota / estado | Status |
|---|---|---|---|---|
| 01 | Home Desktop | [HTML](referencias-html/publico/01_Home_Desktop.html) | `/` | Aprovada; importada |
| 02 | Home Mobile | [HTML](referencias-html/mobile/02_Home_Mobile.html) | `/` | Aprovada; importada |
| 03 | Catálogo Desktop | [HTML](referencias-html/publico/03_Catalogo_Desktop.html) | `/pacotes` | Aprovada; importada |
| 04 | Agenda Desktop | [HTML](referencias-html/publico/04_Agenda_Desktop.html) | `/agenda` | Aprovada; importada |
| 05 | Orçamento Mobile | [HTML](referencias-html/mobile/05_Orcamento_Mobile.html) | `/orcamento` | Aprovada; importada |
| 06 | Dashboard administrativo | [HTML](referencias-html/administrativo/06_Admin_Dashboard.html) | `/admin` | Aprovada; importada |
| 07 | Detalhe de pacote (Intermediário) | [HTML](referencias-html/publico/07_Detalhe_Desktop.html) | `/pacotes/[slug]` | Aprovada; importada |
| 08 | Comparação Desktop | [HTML](referencias-html/publico/08_Comparacao_Desktop.html) | `/pacotes (estado de comparação)` | Aprovada; importada |
| 09 | Evento — conflito | [HTML](referencias-html/administrativo/09_Admin_Evento_Conflito.html) | `/admin/eventos/[id] (estado)` | Aprovada; importada |
| 10 | Autorização pendente | [HTML](referencias-html/administrativo/10_Admin_Autorizacao_Pendente.html) | `/admin/galeria/[id] (estado)` | Aprovada; importada |
| 11 | Galeria | [HTML](referencias-html/publico/11_Galeria_Desktop.html) | `/galeria` | Aprovada |
| 12 | Álbum | [HTML](referencias-html/publico/12_Album_Desktop.html) | `/galeria/[album]` | Aprovada |
| 13 | Lightbox | [HTML](referencias-html/publico/13_Galeria_Lightbox_Desktop.html) | `/galeria/[album] (modal)` | Aprovada |
| 14 | Festa na Piscina | [HTML](referencias-html/publico/14_Festa_na_Piscina_Desktop.html) | `/pacotes/[slug]` | Aprovada |
| 15 | Festa do Pijama | [HTML](referencias-html/publico/15_Festa_do_Pijama_Desktop.html) | `/pacotes/[slug]` | Aprovada |
| 16 | Serviço avulso (pintura facial) | [HTML](referencias-html/publico/16_Servico_Avulso_Desktop.html) | `/servicos/[slug]` | Aprovada |
| 17 | Orçamento Desktop | [HTML](referencias-html/publico/17_Orcamento_Desktop.html) | `/orcamento` | Aprovada |
| 18 | Confirmação de orçamento | [HTML](referencias-html/publico/18_Orcamento_Confirmacao_Desktop.html) | `/orcamento (estado de sucesso)` | Aprovada |
| 19 | Contato | [HTML](referencias-html/publico/19_Contato_Desktop.html) | `/contato` | Aprovada |
| 20 | Privacidade e direitos de imagem | [HTML](referencias-html/publico/20_Privacidade_Direitos_Imagem_Desktop.html) | `/privacidade; /direitos-e-imagem (rota ou âncora)` | Aprovada |
| 21 | Página 404 | [HTML](referencias-html/publico/21_Pagina_404_Desktop.html) | `/404` | Aprovada |
| 22 | Login | — | `/admin/login` | Planejada |
| 23 | Recuperação de senha | — | `/admin/recuperar` | Planejada |
| 24 | MFA | — | `/admin/mfa` | Planejada |
| 25 | Agenda administrativa | — | `/admin/agenda` | Planejada |
| 26 | Cadastro e edição de evento | — | `/admin/eventos/[id] (novo/edição)` | Planejada |
| 27 | Gestão do catálogo | — | `/admin/catalogo` | Planejada |
| 28 | Editor de pacote | — | `/admin/catalogo/[id]` | Planejada |
| 29 | Gestão de atividades | — | `/admin/atividades` | Planejada |
| 30 | Biblioteca de mídia | — | `/admin/galeria` | Planejada |
| 31 | Upload de imagens | — | `/admin/galeria (estado/modal)` | Planejada |
| 32 | Gestão de orçamentos | — | `/admin/orcamentos` | Planejada |
| 33 | Detalhe de orçamento | — | `/admin/orcamentos/[id]` | Planejada |
| 34 | Gestão de conteúdo | — | `/admin/conteudo` | Planejada |
| 35 | Configurações | — | `/admin/configuracoes` | Planejada |
| 36 | Catálogo Mobile | — | `/pacotes` | Planejada |
| 37 | Detalhe de pacote Mobile | — | `/pacotes/[slug]` | Planejada |
| 38 | Comparação Mobile | — | `/pacotes (estado)` | Planejada |
| 39 | Agenda Mobile | — | `/agenda` | Planejada |
| 40 | Galeria Mobile | — | `/galeria` | Planejada |
| 41 | Dashboard administrativo Mobile | — | `/admin` | Planejada |
| 42 | Editor de evento Mobile | — | `/admin/eventos/[id]` | Planejada |

## Cobertura posterior em código

Todos os templates devem ser responsivos de 320 a 1440+ px, mesmo sem prancha mobile própria. Implementar estados de erro, vazio, carregamento, validação, sucesso, indisponibilidade, conflito, retirada de mídia, sessão expirada e permissões conforme requisitos. Não duplicar componentes por cada item do catálogo. Consulte [fluxos](fluxos-do-sistema.md) e [critérios](../desenvolvimento/criterios-de-aceitacao.md).
