// ─────────────────────────────────────────────────────────────────────────────
// EDITE ESTE ARQUIVO antes de publicar as páginas /contato e /anuncie.
// Tudo o que aparece nelas sobre contato, formatos e requisitos vem daqui.
// ─────────────────────────────────────────────────────────────────────────────

export const SITE_NOME = "BusOnTime";
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://busontime.vercel.app";

// Preencha pelo menos um dos dois. Deixe "" para esconder o botão correspondente.
export const EMAIL_CONTATO = ""; // ex.: "contato@seudominio.com.br"
export const WHATSAPP_CONTATO = ""; // só números, com 55 + DDD. Ex.: "5516999999999"

// Dado real do seu Analytics (ex.: { acessosPorMes: 3000 }). Com null, a informação não aparece.
export const AUDIENCIA: { acessosPorMes: number } | null = null;

export type FormatoAnuncio = {
  nome: string;
  tamanho: string;
  onde: string;
  valor: string | null; // null = "sob consulta"
};

// Ponto de partida: ajuste tamanhos, locais e valores ao que você quiser vender.
export const FORMATOS_ANUNCIO: FormatoAnuncio[] = [
  {
    nome: "Banner retangular",
    tamanho: "300 × 250 px",
    onde: "Final da página inicial e das páginas de rota",
    valor: null,
  },
  {
    nome: "Banner horizontal",
    tamanho: "728 × 90 px (computador) e 320 × 100 px (celular)",
    onde: "Entre os blocos da página inicial",
    valor: null,
  },
  {
    nome: "Cartão patrocinado",
    tamanho: "600 × 300 px (proporção 2:1), título de até 40 caracteres e texto de até 90",
    onde: "Bloco destacado na página inicial",
    valor: null,
  },
];

export const PRAZOS_ANUNCIO = ["7 dias", "15 dias", "30 dias"];

export const REQUISITOS_MIDIA = [
  "Formato JPG, PNG ou WebP, de até 300 KB (GIF animado só com aprovação prévia).",
  "Imagem nítida, no tamanho exato do formato escolhido. Pode enviar 2x o tamanho, na mesma proporção.",
  "Texto legível no celular: fonte grande e bom contraste com o fundo.",
  "Link de destino com https:// (seu site, WhatsApp, Instagram ou Google Maps) que funcione.",
  "Nome da empresa e uma forma de contato visíveis na arte ou na página de destino.",
  "Envio com pelo menos 2 dias úteis de antecedência do início da campanha.",
];

export const NAO_ACEITAMOS = [
  "Conteúdo ilegal, enganoso, adulto ou violento.",
  "Jogos de azar, apostas e cassinos.",
  "Propaganda político-partidária.",
  "Promessas de cura ou produtos de saúde sem registro.",
  "Anúncios que imitem botões, alertas do sistema ou os anúncios do Google.",
];

export function linkWhatsApp(mensagem: string): string | null {
  if (!WHATSAPP_CONTATO) return null;
  return `https://wa.me/${WHATSAPP_CONTATO}?text=${encodeURIComponent(mensagem)}`;
}

export function linkEmail(assunto: string, corpo: string): string | null {
  if (!EMAIL_CONTATO) return null;
  return `mailto:${EMAIL_CONTATO}?subject=${encodeURIComponent(assunto)}&body=${encodeURIComponent(corpo)}`;
}
