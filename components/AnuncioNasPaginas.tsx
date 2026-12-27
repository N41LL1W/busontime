import type { ReactNode } from "react";
import { useRouter } from "next/router";
import { EspacoPublicitario } from "./AnuncieAqui";

// Rotas (como o Next as conhece, ex.: "/rota/[slug]") onde o espaço publicitário NÃO aparece.
// Para tirar de mais alguma página (ex.: "/privacy", "/suggest"), é só acrescentar aqui.
const SEM_ESPACO_PUBLICITARIO = new Set(["/", "/anuncie", "/contato", "/404", "/_error"]);

export default function AnuncioNasPaginas({ children }: { children: ReactNode }) {
  const { pathname } = useRouter();

  if (SEM_ESPACO_PUBLICITARIO.has(pathname)) return <>{children}</>;

  return (
    <>
      <div className="mx-auto w-full max-w-2xl px-4 pt-3">
        <EspacoPublicitario slot="topo" />
      </div>

      {children}

      <div className="mx-auto w-full max-w-2xl px-4 pb-8">
        <EspacoPublicitario slot="rodape" />
      </div>
    </>
  );
}
