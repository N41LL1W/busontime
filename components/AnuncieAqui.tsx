import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { ANUNCIOS_ATIVOS } from "../lib/siteConfig";
import type { AnuncioAtivo } from "../lib/siteConfig";

export type Formato = "faixa" | "retangulo" | "cartao";
type Slot = "topo" | "rodape";

const ROTULO_TAMANHO: Record<Formato, string> = {
  faixa: "640 × 100 (celular 320 × 100)",
  retangulo: "300 × 250",
  cartao: "600 × 300",
};
const LARGURA_MAX: Record<Formato, number> = { faixa: 640, retangulo: 300, cartao: 600 };
const PROPORCAO: Record<Formato, string> = {
  faixa: "aspect-[320/100] sm:aspect-[640/100]",
  retangulo: "aspect-[300/250]",
  cartao: "aspect-[600/300]",
};

function RotuloPublicidade() {
  return (
    <p className="mb-1 text-center text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
      Publicidade
    </p>
  );
}

/** Texto padrão quando não há anúncio contratado: convida a anunciar. */
export default function AnuncieAqui({
  variante = "cartao",
  className = "",
}: {
  variante?: "cartao" | "faixa";
  className?: string;
}) {
  if (variante === "faixa") {
    return (
      <aside
        aria-label="Espaço publicitário"
        className={`flex items-center justify-between gap-3 rounded-xl border border-dashed border-orange-300 bg-orange-50/60 px-4 py-2 text-xs dark:border-orange-800 dark:bg-orange-950/20 ${className}`}
      >
        <span className="min-w-0 truncate text-muted-foreground">
          <strong className="mr-2 text-[10px] uppercase tracking-widest">Publicidade</strong>
          Seu negócio aqui
        </span>
        <Link
          href="/anuncie"
          className="shrink-0 rounded-lg bg-orange-600 px-3 py-1 font-semibold text-white hover:bg-orange-700"
        >
          Anuncie aqui
        </Link>
      </aside>
    );
  }

  return (
    <aside
      aria-label="Espaço publicitário"
      className={`rounded-2xl border border-dashed border-orange-300 bg-orange-50/60 p-5 text-center dark:border-orange-800 dark:bg-orange-950/20 ${className}`}
    >
      <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">Publicidade</p>
      <p className="mt-1 text-base font-bold text-foreground">Seu negócio aqui</p>
      <p className="mt-1 text-sm text-muted-foreground">
        Anuncie para quem consulta horários de ônibus na região de Ribeirão Preto.
      </p>
      <Link
        href="/anuncie"
        className="mt-3 inline-block rounded-xl bg-orange-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-orange-700"
      >
        Anuncie aqui
      </Link>
    </aside>
  );
}

/** Arte de demonstração, no tamanho e proporção reais do formato. */
export function ModeloDeAnuncio({ formato }: { formato: Formato }) {
  return (
    <div
      className={`mx-auto flex w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-orange-400 bg-gradient-to-br from-orange-100 to-amber-50 text-center dark:from-orange-950/50 dark:to-amber-950/30 ${PROPORCAO[formato]}`}
      style={{ maxWidth: LARGURA_MAX[formato] }}
    >
      <span className="text-[10px] font-bold uppercase tracking-widest text-orange-700 dark:text-orange-300">
        Modelo de anúncio
      </span>
      <span className="text-sm font-extrabold text-orange-900 dark:text-orange-100 sm:text-base">SUA MARCA AQUI</span>
      <span className="text-[11px] text-orange-800/80 dark:text-orange-200/80">{ROTULO_TAMANHO[formato]} px</span>
    </div>
  );
}

/** Anúncio contratado: usa a arte do computador em telas largas e a do celular nas estreitas. */
function AnuncioReal({ anuncio }: { anuncio: AnuncioAtivo }) {
  const desktop = anuncio.imagemDesktop ?? anuncio.imagem;
  const mobile = anuncio.imagemMobile ?? anuncio.imagem ?? desktop;
  return (
    <aside aria-label="Publicidade">
      <RotuloPublicidade />
      <a href={anuncio.link} target="_blank" rel="sponsored noopener noreferrer" className="block">
        <picture>
          {desktop && <source media="(min-width: 640px)" srcSet={desktop} />}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={mobile}
            alt={anuncio.alt}
            className="mx-auto h-auto max-w-full rounded-xl border"
            style={{ maxWidth: LARGURA_MAX[anuncio.formato] }}
            loading="lazy"
          />
        </picture>
      </a>
    </aside>
  );
}

function formatoDaPrevia(previa: string | null, slot: Slot): Formato | null {
  if (!previa) return null;
  if (previa === "tudo") return slot === "topo" ? "faixa" : "cartao";
  if (previa === "faixa") return slot === "topo" ? "faixa" : null;
  if (previa === "retangulo" || previa === "cartao") return slot === "rodape" ? previa : null;
  return null;
}

/**
 * O espaço que aparece no topo e no rodapé das páginas. Ordem de decisão:
 * 1) ?previa=... na URL  → mostra o modelo (para mostrar ao cliente);
 * 2) anúncio contratado em ANUNCIOS_ATIVOS para este espaço e esta página;
 * 3) senão, o convite "Anuncie aqui".
 */
export function EspacoPublicitario({ slot, className = "" }: { slot: Slot; className?: string }) {
  const { pathname, asPath } = useRouter();
  const [previa, setPrevia] = useState<string | null>(null);

  // Lê o ?previa= direto do endereço do navegador (funciona em página estática)
  useEffect(() => {
    setPrevia(new URLSearchParams(window.location.search).get("previa"));
  }, [asPath]);

  const modelo = formatoDaPrevia(previa, slot);
  if (modelo) {
    return (
      <aside aria-label="Prévia de anúncio" className={className}>
        <RotuloPublicidade />
        <ModeloDeAnuncio formato={modelo} />
      </aside>
    );
  }

  const tipoPagina = pathname.startsWith("/rota/") ? "rotas" : pathname === "/circular" ? "circulares" : "outras";
  const real = ANUNCIOS_ATIVOS.find(
    (a) => a.slot === slot && ((a.paginas ?? "todas") === "todas" || a.paginas === tipoPagina)
  );
  if (real) {
    return (
      <div className={className}>
        <AnuncioReal anuncio={real} />
      </div>
    );
  }

  return <AnuncieAqui variante={slot === "topo" ? "faixa" : "cartao"} className={className} />;
}
