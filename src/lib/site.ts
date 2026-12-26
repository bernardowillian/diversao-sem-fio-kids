/** Destinos previstos em docs/design/fluxos.md (seção 9). */
export const navigation = [
  { label: "Início", href: "/" },
  { label: "Quem somos", href: "/#quem-somos" },
  { label: "Experiências", href: "/#experiencias" },
  { label: "Pacotes", href: "/pacotes" },
  { label: "Galeria", href: "/galeria" },
  { label: "Agenda", href: "/agenda" },
  { label: "Contato", href: "/contato" },
] as const;

/**
 * O número comercial ainda não foi validado (D22). Enquanto for `null`, o CTA
 * leva à página de contato. Após a validação, preencher só com dígitos, com DDI.
 */
const whatsappNumber: string | null = null;

const quoteMessage = "Olá! Gostaria de um orçamento para a minha festa.";

export const quoteHref = whatsappNumber
  ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(quoteMessage)}`
  : "/contato";
