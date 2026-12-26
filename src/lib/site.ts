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

export const instagramHref = "https://www.instagram.com/diversaosemfio.kids/";

/** Número comercial confirmado pelo mantenedor (D44): só dígitos, com DDI. */
const whatsappNumber = "5534988300328";

const quoteMessage = "Olá! Gostaria de um orçamento para a minha festa.";

export const whatsappHref = `https://wa.me/${whatsappNumber}`;

/** Conversa com mensagem editável; nada é enviado automaticamente (D22). */
export const quoteHref = `${whatsappHref}?text=${encodeURIComponent(quoteMessage)}`;
