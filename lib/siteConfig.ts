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
  id: "faixa" | "retangulo" | "cartao";
  nome: string;
  tamanho: string;
  onde: string;
  valor: string | null; // null = "sob consulta"
};

export const FORMATOS_ANUNCIO: FormatoAnuncio[] = [
  {
    id: "faixa",
    nome: "Faixa no topo",
    tamanho: "Computador 640 × 100 px · Celular 320 × 100 px (envie as duas artes)",
    onde: "Topo de todas as páginas, exceto a inicial",
    valor: null,
  },
  {
    id: "retangulo",
    nome: "Retângulo no rodapé",
    tamanho: "300 × 250 px (igual no computador e no celular)",
    onde: "Rodapé de todas as páginas, exceto a inicial",
    valor: null,
  },
  {
    id: "cartao",
    nome: "Cartão no rodapé",
    tamanho: "600 × 300 px (proporção 2:1). No celular a arte reduz, então use letras grandes",
    onde: "Rodapé de todas as páginas, exceto a inicial",
    valor: null,
  },
];

// Anúncios contratados. Vazio = aparece o convite "Anuncie aqui".
export type AnuncioAtivo = {
  slot: "topo" | "rodape";
  formato: "faixa" | "retangulo" | "cartao";
  paginas?: "todas" | "rotas" | "circulares"; // padrão: todas
  imagem?: string; // use esta se tiver uma arte só
  imagemDesktop?: string; // ou estas duas
  imagemMobile?: string;
  link: string;
  alt: string;
};

export const ANUNCIOS_ATIVOS: AnuncioAtivo[] = [];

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
