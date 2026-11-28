# Segurança, privacidade e riscos

> Extratos do [documento mestre vigente](../planejamento/documento-mestre.md), preservados para consulta temática. O documento mestre e as decisões posteriores são as referências normativas; hipóteses e pendências não são regras comerciais aprovadas. Repositório privado (confirmado em 28/11/2026): não versionar fotos de menores, dados de clientes, segredos, documentos de autorização ou backups. O texto de privacidade exige revisão antes de publicação.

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
| D | Proprietária aprova jornada formulário + WhatsApp? Dados mínimos e comparação? | UX e captação |
| O | Orçamento de infraestrutura/manutenção e titularidade das contas, domínio e acesso? | Stack e custo |
| O | Necessidade de segundo admin, calendário externo, vídeos, relatórios e campanhas? | V2 |

**Workshop recomendado:** primeiro validar catálogo, condições de segurança e operação de agenda; depois direitos de imagens e conteúdo; em seguida revisar wireframes, conceito artístico e custos. Registrar resposta, data, responsável e decisão. Não publicar conteúdo pendente como fato. Se faltar autorização de fotos, usar ilustrações e materiais sem identificação; se faltar política de agenda, mostrar consulta.

No plano gratuito do Supabase, backups automáticos não estão incluídos. Validar cópias externas criptografadas do banco e mídia e restauração antes do lançamento; ver [infraestrutura e custos](infraestrutura-e-custos.md). Não reduzir MFA/RLS/autorização para economizar.
