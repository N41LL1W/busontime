import Head from "next/head";
import Link from "next/link";
import {
  AUDIENCIA,
  FORMATOS_ANUNCIO,
  NAO_ACEITAMOS,
  PRAZOS_ANUNCIO,
  REQUISITOS_MIDIA,
  SITE_NOME,
  linkEmail,
  linkWhatsApp,
} from "../lib/siteConfig";
import PreviaFormatos from "../components/PreviaFormatos";

const passos = [
  "Escolha o formato e o período do anúncio.",
  "Fale com a gente pelo WhatsApp ou e-mail, informando o nome da empresa, o formato e o período.",
  "Envie a arte e o link de destino, seguindo os requisitos abaixo.",
  "Analisamos o material e combinamos as datas de início e fim.",
  "O anúncio entra no ar, identificado como publicidade, durante todo o período.",
];

export default function AnunciePage() {
  const mensagem = `Olá! Quero anunciar no ${SITE_NOME}. Empresa: [nome]. Formato: [formato]. Período: [dias].`;
  const whats = linkWhatsApp(mensagem);
  const email = linkEmail(`Anúncio no ${SITE_NOME}`, mensagem);

  return (
    <>
      <Head>
        <title>Anuncie no BusOnTime | Publicidade para quem pega ônibus na região</title>
        <meta
          name="description"
          content="Anuncie seu negócio no BusOnTime: banners e cartões patrocinados vistos por quem consulta horários de ônibus na região de Ribeirão Preto. Veja formatos e requisitos."
        />
      </Head>

      <div className="min-h-screen bg-background pb-24">
        <div className="mx-auto max-w-2xl space-y-6 px-4 py-8">
          <section className="rounded-3xl bg-gradient-to-br from-orange-500 to-rose-600 p-6 text-white shadow-lg">
            <h1 className="text-2xl font-bold leading-tight">Anuncie para quem pega ônibus na região</h1>
            <p className="mt-2 text-sm leading-relaxed text-orange-50/95">
              O {SITE_NOME} é consultado por quem precisa saber a que horas o ônibus sai. Seu negócio aparece
              quando a pessoa está planejando o dia, de forma identificada e sem atrapalhar a consulta.
            </p>
            {AUDIENCIA && (
              <p className="mt-3 inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-medium">
                📈 {AUDIENCIA.acessosPorMes.toLocaleString("pt-BR")} acessos por mês
              </p>
            )}
          </section>

          <section className="rounded-2xl border bg-card p-5 shadow-sm">
            <h2 className="text-base font-semibold text-foreground">Formatos disponíveis</h2>
            <div className="mt-3 space-y-3">
              {FORMATOS_ANUNCIO.map((f) => (
                <div key={f.nome} className="rounded-xl border bg-muted/20 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-sm font-semibold text-foreground">{f.nome}</p>
                    <span className="shrink-0 rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
                      {f.valor ?? "Sob consulta"}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">Tamanho: {f.tamanho}</p>
                  <p className="text-xs text-muted-foreground">Onde aparece: {f.onde}</p>
                </div>
              ))}
            </div>
            <p className="mt-3 text-xs text-muted-foreground">
              Períodos: {PRAZOS_ANUNCIO.join(", ")}. Valores e condições combinados no contato.
            </p>
          </section>

          <PreviaFormatos />

          <section className="rounded-2xl border bg-card p-5 shadow-sm">
            <h2 className="text-base font-semibold text-foreground">Requisitos da mídia</h2>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              {REQUISITOS_MIDIA.map((r) => (
                <li key={r} className="flex gap-2">
                  <span className="text-primary">✓</span>
                  {r}
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl border bg-card p-5 shadow-sm">
            <h2 className="text-base font-semibold text-foreground">O que não aceitamos</h2>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              {NAO_ACEITAMOS.map((r) => (
                <li key={r} className="flex gap-2">
                  <span className="text-destructive">✕</span>
                  {r}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-muted-foreground">
              Todo anúncio passa por análise e pode ser recusado ou removido se descumprir estas regras.
            </p>
          </section>

          <section className="rounded-2xl border bg-card p-5 shadow-sm">
            <h2 className="text-base font-semibold text-foreground">Como funciona</h2>
            <ol className="mt-3 space-y-3 text-sm text-muted-foreground">
              {passos.map((p, i) => (
                <li key={p} className="flex gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                    {i + 1}
                  </span>
                  {p}
                </li>
              ))}
            </ol>
          </section>

          <section className="rounded-2xl border-2 border-primary/30 bg-primary/5 p-5 text-center shadow-sm">
            <h2 className="text-base font-semibold text-foreground">Vamos conversar?</h2>
            <p className="mt-1 text-sm text-muted-foreground">Conte qual é o seu negócio e o período que você tem em mente.</p>
            <div className="mt-4 flex flex-wrap justify-center gap-3">
              {whats && (
                <a href={whats} target="_blank" rel="noreferrer" className="rounded-xl bg-green-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-green-700 transition-colors">
                  Chamar no WhatsApp
                </a>
              )}
              {email && (
                <a href={email} className="rounded-xl border border-primary/40 bg-card px-5 py-2.5 text-sm font-semibold text-primary hover:bg-primary/5 transition-colors">
                  Enviar e-mail
                </a>
              )}
              {!whats && !email && (
                <Link href="/contato" className="rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground">
                  Ir para a página de contato
                </Link>
              )}
            </div>
            <p className="mt-3 text-xs text-muted-foreground">
              Veja também a <Link href="/contato" className="text-primary hover:underline">página de contato</Link>.
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
