# Arquitetura técnica proposta

> Diretriz vigente (D22): WhatsApp é o canal principal de contato, orçamento e negociação. CTAs de orçamento levam diretamente à conversa com mensagem contextualizada e editável, sem exigir cadastro, formulário ou gravação de lead; não enviar mensagens automaticamente. Formulário registrado permanece alternativa opcional para quem preferir retorno da equipe, com WhatsApp destacado antes e depois. O painel organiza leads de formulário e permite registro manual de contatos recebidos pelo WhatsApp, notas/status e conversão manual em evento; não é chat, CRM complexo, checkout nem negociação dentro do site. Clique no WhatsApp não prova envio ou contratação. Não incluir PII de crianças, telefone do responsável ou observações privadas em URLs/analytics. O número da empresa precisa ser validado. Disponibilidade é indicativa; confirmação humana.


> Extratos do [documento mestre vigente](../planejamento/documento-mestre.md), preservados para consulta temática. O documento mestre e as decisões posteriores são as referências normativas; hipóteses e pendências não são regras comerciais aprovadas. Nenhuma dependência instalada, infraestrutura configurada ou implementação iniciada; decidir versões e custos com base em evidências na etapa técnica.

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

**Stack principal [R]:** Next.js (App Router), React, TypeScript, Tailwind CSS + tokens CSS, biblioteca acessível de primitives quando útil, CSS/SVG + Motion seletivo, Supabase (PostgreSQL/Auth/Storage/Edge Functions), GitHub com CI e ambientes dev/preview/produção; provedor de hospedagem comercial a validar, priorizando menor custo. Definir versões suportadas na implementação após consultar documentação/changelogs oficiais; não fixar versão imaginada. Um repositório modular, sem microserviços. Nada será implementado nesta etapa.

### 18.2 Fluxo de arquitetura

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

## Diretriz vigente de infraestrutura

Ver [infraestrutura e custos](infraestrutura-e-custos.md): opções gratuitas primeiro, provedor comercial pendente, Supabase Free no desenvolvimento e produção condicionada aos gates. Nenhum servidor separado previsto. Confirmar termos e testes antes do deploy.
