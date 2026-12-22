import Head from "next/head";
import Link from "next/link";
import { SITE_NOME, linkEmail, linkWhatsApp } from "../lib/siteConfig";

const assuntos = [
  {
    icone: "🕐",
    titulo: "Horário errado ou desatualizado",
    texto: "Viu algo diferente do que o ônibus faz? Conte qual rota, dia e horário que corrigimos.",
    mensagem: `Olá! Encontrei um horário diferente no ${SITE_NOME}. Rota: [origem → destino]. Dia: [dia]. Horário correto: [horário].`,
  },
  {
    icone: "🚌",
    titulo: "Empresa ou prefeitura",
    texto: "Representa uma empresa de ônibus ou uma prefeitura? Envie a tabela atualizada que publicamos com crédito à fonte.",
    mensagem: `Olá! Represento [empresa ou prefeitura] e gostaria de enviar a tabela de horários para o ${SITE_NOME}.`,
  },
  {
    icone: "📣",
    titulo: "Imprensa e parcerias",
    texto: "Rádios, portais, escolas e empresas que queiram divulgar o BusOnTime ou fazer parceria.",
    mensagem: `Olá! Gostaria de falar sobre uma parceria ou divulgação do ${SITE_NOME}.`,
  },
];

export default function ContatoPage() {
  const whats = linkWhatsApp(`Olá! Vim pelo site do ${SITE_NOME}.`);
  const email = linkEmail(`Contato pelo ${SITE_NOME}`, "Olá! ");

  return (
    <>
      <Head>
        <title>Contato | BusOnTime</title>
        <meta
          name="description"
          content="Fale com o BusOnTime: corrija um horário, envie a tabela da sua empresa ou prefeitura, sugira uma linha ou anuncie."
        />
      </Head>

      <div className="min-h-screen bg-background pb-24">
        <div className="mx-auto max-w-2xl space-y-6 px-4 py-8">
          <div className="rounded-2xl border bg-card p-6 shadow-sm">
            <h1 className="text-2xl font-bold text-foreground">Contato</h1>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              O {SITE_NOME} é mantido por uma única pessoa, e as correções de quem usa os ônibus todo dia são o
              que mais melhora o site. Escolha o assunto e fale com a gente.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              {whats && (
                <a href={whats} target="_blank" rel="noreferrer" className="rounded-xl bg-green-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-green-700 transition-colors">
                  WhatsApp
                </a>
              )}
              {email && (
                <a href={email} className="rounded-xl border border-primary/40 px-4 py-2.5 text-sm font-semibold text-primary hover:bg-primary/5 transition-colors">
                  E-mail
                </a>
              )}
              <Link href="/suggest" className="rounded-xl border px-4 py-2.5 text-sm font-semibold text-foreground hover:bg-muted/40 transition-colors">
                Sugerir uma linha
              </Link>
            </div>
            {!whats && !email && (
              <p className="mt-3 text-xs text-muted-foreground">
                No momento, o canal de contato é o formulário da página &quot;Sugerir&quot;.
              </p>
            )}
          </div>

          <div className="space-y-3">
            {assuntos.map((a) => {
              const w = linkWhatsApp(a.mensagem);
              return (
                <div key={a.titulo} className="rounded-2xl border bg-card p-5 shadow-sm">
                  <p className="text-sm font-semibold text-foreground">
                    <span aria-hidden="true">{a.icone}</span> {a.titulo}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">{a.texto}</p>
                  {w && (
                    <a href={w} target="_blank" rel="noreferrer" className="mt-2 inline-block text-xs font-medium text-primary hover:underline">
                      Falar sobre isso no WhatsApp →
                    </a>
                  )}
                </div>
              );
            })}
          </div>

          <Link href="/anuncie" className="flex items-center justify-between rounded-2xl border bg-card p-5 shadow-sm transition-colors hover:bg-muted/30">
            <div>
              <p className="text-sm font-semibold text-foreground">Quer anunciar no BusOnTime?</p>
              <p className="mt-0.5 text-xs text-muted-foreground">Veja formatos, requisitos de mídia e como funciona.</p>
            </div>
            <span className="text-lg text-primary">→</span>
          </Link>
        </div>
      </div>
    </>
  );
}
