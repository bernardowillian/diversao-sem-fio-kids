# Animações e microinterações

> Extratos do [documento mestre v1.0](../planejamento/documento-mestre.md), preservados para consulta temática. O documento mestre e as decisões posteriores são as referências normativas; hipóteses e pendências não são regras comerciais aprovadas. 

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

A C02-T01 materializa esses tokens no [CSS global](../../src/app/globals.css) e demonstra uma transição de cor de 120 ms na [prévia local](../../README.md#prévia-do-design-system). A preferência de movimento reduzido zera a duração. As animações de produto da tabela permanecem planejadas.
