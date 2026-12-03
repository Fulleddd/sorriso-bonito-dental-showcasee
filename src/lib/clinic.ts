// Clinic facts shown across the site. Real values come from the clinic's Instagram profile.
export const CLINIC = {
  name: "Sorriso Bonito",
  legalName: "Consultório Dentário Sorriso Bonito",
  tagline: "Consultório Dentário Especializado",
  city: "Tete, Moçambique",
  phoneDisplay: "+258 86 41 41 111",
  phoneHref: "tel:+258864141111",
  whatsappNumber: "258864141111",
  instagramHandle: "@sorrisobonito25",
  instagramUrl: "https://www.instagram.com/sorrisobonito25",
} as const;

export function whatsappUrl(message: string): string {
  return `https://wa.me/${CLINIC.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const SERVICES = [
  {
    title: "Ortodontia",
    description: "Aparelhos fixos para alinhar os dentes e corrigir a mordida, com acompanhamento regular.",
  },
  {
    title: "Implantes Dentários",
    description: "Reposição de dentes perdidos com implantes que devolvem função e naturalidade ao sorriso.",
  },
  {
    title: "Prótese Dentária",
    description: "Próteses fixas e removíveis feitas à medida para mastigar e sorrir com conforto.",
  },
  {
    title: "Consulta de Avaliação",
    description: "Exame completo da boca e plano de tratamento explicado com clareza.",
  },
  {
    title: "Limpeza e Prevenção",
    description: "Higiene oral profissional e cuidados com a gengiva para manter o sorriso saudável.",
  },
  {
    title: "Estética Dentária",
    description: "Tratamentos para melhorar a cor, a forma e a harmonia dos dentes.",
  },
] as const;

export const SERVICE_NAMES: readonly string[] = SERVICES.map((s) => s.title);
