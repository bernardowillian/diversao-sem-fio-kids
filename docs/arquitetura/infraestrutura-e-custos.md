# Infraestrutura e custos — estratégia vigente

Atualizado em 28/11/2026. A prioridade aprovada é minimizar custos recorrentes sem comprometer segurança, privacidade, recuperação, regras de negócio ou qualidade. Domínio próprio: presente de um ano pago pelo solicitante; valor, extensão, titularidade e renovação a definir. Não contratar serviços, criar contas ou provisionar infraestrutura sem autorização.

## Proposta técnica
- Preservar a proposta Next.js/React/TypeScript/Tailwind e PostgreSQL/Supabase; validar versões e compatibilidade antes de implementar. Supabase é a escolha para banco, Auth e Storage; usar Edge Functions e funções/transações PostgreSQL quando pertinentes. Lógica de servidor do framework quando necessária. Sem VPS, servidor Node dedicado ou microserviços no MVP.
- Desenvolvimento local com ferramentas gratuitas e dados fictícios. Supabase Free para testes remotos. Avaliar Supabase Free para produção inicial somente se os riscos de pausa, limites, backups, recuperação e disponibilidade forem aceitos e os gates de lançamento satisfeitos. Caso contrário, Supabase Pro.
- Hospedagem comercial ainda não escolhida; decisão deliberadamente adiada para etapa final (D24), antes de publicar. Desenvolver localmente, sem acoplamento ao provedor. Testar primeiro Cloudflare Workers/Static Assets, com pré-renderização e cache quando seguros, compatibilidade Next.js e limites de CPU; validar termos e suporte das rotas, autenticação, SSR, imagens e invalidação de cache. Netlify Free é candidata comercial alternativa, limitada por créditos; validar integração com Git privado e condições atuais. Vercel Hobby não pode ser usada para o site comercial; Vercel Pro é alternativa paga. Evitar dependência desnecessária de APIs proprietárias.
- Não transformar o catálogo dinâmico em conteúdo que exige deploy manual para cada alteração; não reduzir requisitos de autorização, MFA, validação no servidor, idempotência, conflitos transacionais ou revogação de mídia para economizar.
- WhatsApp é canal principal de orçamento e negociação por link e mensagem editável, sem formulário obrigatório e sem API paga no MVP. E-mail de recuperação e notificação: avaliar SMTP/transacional com franquia gratuita e domínio verificado, respeitando privacidade e limites. O SMTP padrão Supabase é para demonstração e restringe destinatários; dashboard continua fallback. Não contratar domínio personalizado do Supabase: domínio público da aplicação basta.

## Cenários de custo base (USD/mês, referência consultada em 28/11/2026)
| Cenário | Hospedagem | Supabase | Base mensal |
|---|---|---|---:|
| Desenvolvimento | Local ou ambiente de teste não comercial | Free | US$ 0 |
| Produção econômica, condicionada a teste e aprovação de riscos | Cloudflare/Netlify Free se adequado | Free | US$ 0 |
| Priorizar confiabilidade de dados | Hospedagem gratuita compatível | Pro | US$ 25 |
| Preferência Vercel | Pro | Free, sujeito aos gates | US$ 20 |
| Ambos pagos | Vercel Pro | Pro | US$ 45 |

Valores base, sem domínio, impostos, câmbio, serviços de e-mail, backups externos, excedentes ou assentos adicionais. Não prometer operação gratuita contínua. Antes de contratar, revalidar preços e termos.

## Limites e gates
- Supabase Free: 500 MB de banco, 1 GB de Storage, 5 GB de egress (ver categorias e franquias vigentes), 50 mil usuários ativos mensais, 500 mil invocações de Edge Functions. Pausa após baixa atividade por uma semana; não inclui backups automáticos. Backups externos seguros de banco e mídia (separados), restauração testada, meta RPO/RTO do documento mestre e plano de indisponibilidade antes de publicar. Pro a partir de US$ 25/mês, sem pausa por inatividade e com backup diário de banco; mídia ainda exige cópia separada.
- Cloudflare Workers Free: 100 mil requisições dinâmicas/dia e 10 ms de CPU por requisição; ativos estáticos gratuitos e ilimitados segundo documentação. SSR pode exceder CPU; medir, não assumir compatibilidade ou gratuidade. Netlify Free: 300 créditos/mês compartilhados entre consumo e deploys, verificar regras e bloqueio quando esgotados.
- Otimizar imagens autorizadas para web, miniaturas, lazy loading e cache respeitando retirada de mídia; sem vídeo hospedado no MVP. Monitorar egress, armazenamento, execução, erros, disponibilidade e orçamento. Sem dados privados em logs, previews, GitHub ou backups não protegidos.
- Proposta de alerta: revisão ao atingir 70% da franquia; planejar migração/upgrade antes de 85% ou se houver pausa, falhas, recuperação não demonstrada ou disponibilidade inadequada. Percentuais são recomendações, não limites dos provedores. Configurar teto/alertas quando disponíveis, sem upgrade automático.
- Se Free não cumprir os critérios, apresentar alternativas e custo ao solicitante antes da publicação; não mascarar limitações com reservas falsas, dados públicos privados ou supressão de segurança.

## Fontes oficiais
- https://vercel.com/docs/limits/fair-use-guidelines
- https://vercel.com/docs/plans/pro-plan
- https://supabase.com/pricing
- https://supabase.com/docs/guides/platform/free-project-pausing
- https://supabase.com/docs/guides/platform/backups
- https://supabase.com/docs/guides/auth/auth-smtp
- https://developers.cloudflare.com/workers/platform/limits/
- https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/
- https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/
- https://www.netlify.com/platform/
- https://www.netlify.com/pricing/

Nenhuma infraestrutura foi criada ou contratada.
