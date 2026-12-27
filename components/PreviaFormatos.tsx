import Link from "next/link";
import { ModeloDeAnuncio } from "./AnuncieAqui";

const links = [
  { texto: "Faixa no topo", previa: "faixa" },
  { texto: "Retângulo no rodapé", previa: "retangulo" },
  { texto: "Cartão no rodapé", previa: "cartao" },
  { texto: "Topo + rodapé juntos", previa: "tudo" },
];

const comparativo = [
  { formato: "Faixa (topo)", pc: "640 × 100 px", celular: "320 × 100 px (envie as duas artes)" },
  { formato: "Retângulo (rodapé)", pc: "300 × 250 px", celular: "300 × 250 px (igual)" },
  { formato: "Cartão (rodapé)", pc: "600 × 300 px", celular: "reduz na proporção: use letras grandes" },
];

export default function PreviaFormatos() {
  return (
    <section className="rounded-2xl border bg-card p-5 shadow-sm">
      <h2 className="text-base font-semibold text-foreground">Veja como fica</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Os espaços aparecem no topo e no rodapé de todas as páginas, menos a inicial. Estes são os modelos nos
        tamanhos reais. Reduza a janela do navegador para ver como ficam no celular.
      </p>

      <div className="mt-4 space-y-5">
        <div>
          <p className="mb-1.5 text-xs font-semibold text-foreground">Faixa no topo</p>
          <ModeloDeAnuncio formato="faixa" />
        </div>
        <div>
          <p className="mb-1.5 text-xs font-semibold text-foreground">Retângulo no rodapé</p>
          <ModeloDeAnuncio formato="retangulo" />
        </div>
        <div>
          <p className="mb-1.5 text-xs font-semibold text-foreground">Cartão no rodapé</p>
          <ModeloDeAnuncio formato="cartao" />
        </div>
      </div>

      <div className="mt-5 overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b text-left text-muted-foreground">
              <th className="py-2 pr-3 font-medium">Formato</th>
              <th className="py-2 pr-3 font-medium">Computador</th>
              <th className="py-2 font-medium">Celular</th>
            </tr>
          </thead>
          <tbody>
            {comparativo.map((c) => (
              <tr key={c.formato} className="border-b last:border-0">
                <td className="py-2 pr-3 font-semibold text-foreground">{c.formato}</td>
                <td className="py-2 pr-3 text-muted-foreground">{c.pc}</td>
                <td className="py-2 text-muted-foreground">{c.celular}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-5">
        <p className="text-sm font-semibold text-foreground">Veja em uma página de verdade</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {links.map((l) => (
            <Link
              key={l.previa}
              href={`/circular?previa=${l.previa}`}
              className="rounded-lg border px-3 py-1.5 text-xs font-medium text-primary hover:bg-primary/5"
            >
              {l.texto}
            </Link>
          ))}
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          Funciona em qualquer página: acrescente <code>?previa=cartao</code> ao endereço (ou{" "}
          <code>faixa</code>, <code>retangulo</code>, <code>tudo</code>).
        </p>
      </div>
    </section>
  );
}
