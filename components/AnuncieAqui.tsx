import Link from "next/link";

/**
 * Cartão "Anuncie aqui": espaço publicitário próprio do site (não é do Google).
 * Fica identificado como publicidade e leva à página /anuncie.
 * Quando um anunciante fechar, use o AnuncioPatrocinado (abaixo) no lugar.
 */
export default function AnuncieAqui({ className = "" }: { className?: string }) {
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

type AnuncioPatrocinadoProps = {
  imagem: string; // caminho em /public, ex.: "/anuncios/padaria.webp"
  link: string; // destino com https://
  alt: string; // descrição da arte, para acessibilidade
  largura?: number;
  altura?: number;
};

/** Anúncio vendido diretamente: mostra a arte do anunciante com o rótulo "Publicidade". */
export function AnuncioPatrocinado({ imagem, link, alt, largura = 600, altura = 300 }: AnuncioPatrocinadoProps) {
  return (
    <aside aria-label="Publicidade" className="text-center">
      <p className="mb-1 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">Publicidade</p>
      <a href={link} target="_blank" rel="sponsored noopener noreferrer">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imagem}
          alt={alt}
          width={largura}
          height={altura}
          className="mx-auto h-auto max-w-full rounded-xl border"
          loading="lazy"
        />
      </a>
    </aside>
  );
}
