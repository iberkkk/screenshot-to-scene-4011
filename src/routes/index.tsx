import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowRight } from "lucide-react";
import { RouteError, RouteNotFound } from "@/components/site/route-states";
import {
  Container,
  Crest,
  DemoNotice,
  EmptyState,
  MatchCard,
  NewsCard,
  SectionHeading,
} from "@/components/site/ui";
import { images } from "@/data/images";
import { titles } from "@/data/titulos";
import { siteContentQuery } from "@/lib/queries";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(siteContentQuery),
  head: () => ({
    meta: pageMeta(
      "Aqui é Corinthians",
      "Notícias, próximos jogos, história, títulos e tudo sobre o Sport Club Corinthians Paulista, o time do povo.",
    ),
  }),
  component: Index,
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
});

const moreLink =
  "inline-flex items-center gap-2 font-display text-lg font-semibold tracking-wide uppercase text-muted-foreground transition-colors hover:text-foreground";

function Index() {
  const { data } = useSuspenseQuery(siteContentQuery);
  const upcoming = data.matches.filter((m) => m.score_corinthians === null).slice(0, 3);
  const latest = data.news.slice(0, 3);
  const hasDemo = [...upcoming, ...latest].some((x) => x.is_demo);

  return (
    <>
      <section className="relative isolate flex min-h-[calc(100svh-4rem)] items-end overflow-hidden">
        <img
          src={images.arenaNoite}
          alt="Estádio iluminado em noite de jogo (imagem ilustrativa)"
          fetchPriority="high"
          width={1792}
          height={1008}
          className="absolute inset-0 -z-20 size-full object-cover"
        />
        <div className="hero-fade absolute inset-0 -z-10" />
        <Container className="pt-24 pb-16 sm:pb-24">
          <Crest priority className="animate-rise size-32 sm:size-44" />
          <p className="animate-rise mt-8 flex items-center gap-2 text-xs font-semibold tracking-[0.3em] text-muted-foreground uppercase [animation-delay:80ms]">
            <span className="h-px w-10 bg-brand" />
            Desde 1º de setembro de 1910
          </p>
          <h1 className="animate-rise mt-4 max-w-5xl text-6xl font-extrabold [animation-delay:160ms] sm:text-8xl lg:text-9xl">
            Aqui é Corinthians! <span className="text-muted-foreground">O time do povo.</span>
          </h1>
          <div className="animate-rise mt-10 flex flex-wrap gap-4 [animation-delay:260ms]">
            <Link
              to="/historia"
              className="group inline-flex items-center gap-3 rounded-md bg-primary px-7 py-4 font-display text-xl font-bold tracking-wide text-primary-foreground uppercase transition-transform hover:-translate-y-0.5"
            >
              Conheça nossa história
              <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/jogos"
              className="inline-flex items-center rounded-md border border-foreground/40 px-7 py-4 font-display text-xl font-bold tracking-wide uppercase backdrop-blur-sm transition-colors hover:border-brand"
            >
              Próximos jogos
            </Link>
          </div>
        </Container>
      </section>

      <section className="border-y border-border bg-surface">
        <Container className="grid grid-cols-2 gap-px sm:grid-cols-3 lg:grid-cols-6">
          {titles.map((t) => (
            <Link key={t.id} to="/titulos" className="group px-2 py-8 text-center">
              <p className="font-display text-6xl font-extrabold transition-colors group-hover:text-brand">
                {t.years.length}
              </p>
              <p className="mt-1 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                {t.name}
              </p>
            </Link>
          ))}
        </Container>
      </section>

      <Container className="space-y-24 pt-20">
        {hasDemo ? (
          <DemoNotice>
            os jogos e as notícias marcados como fictícios são exemplos para mostrar o site. Troque
            pelos dados reais na área de administração.
          </DemoNotice>
        ) : null}

        <section>
          <SectionHeading
            eyebrow="Agenda"
            title="Próximos jogos"
            action={
              <Link to="/jogos" className={moreLink}>
                Calendário completo <ArrowRight className="size-4" />
              </Link>
            }
          />
          {upcoming.length ? (
            <div className="grid gap-6 md:grid-cols-3">
              {upcoming.map((m) => (
                <MatchCard key={m.id} match={m} />
              ))}
            </div>
          ) : (
            <EmptyState>Nenhum jogo agendado no momento.</EmptyState>
          )}
        </section>

        <section>
          <SectionHeading
            eyebrow="Últimas"
            title="Notícias do Timão"
            action={
              <Link to="/noticias" className={moreLink}>
                Todas as notícias <ArrowRight className="size-4" />
              </Link>
            }
          />
          {latest.length ? (
            <div className="grid gap-6 md:grid-cols-3">
              {latest.map((n) => (
                <NewsCard key={n.id} item={n} />
              ))}
            </div>
          ) : (
            <EmptyState>Nenhuma notícia publicada ainda.</EmptyState>
          )}
        </section>

        <section className="relative isolate overflow-hidden rounded-2xl border border-border">
          <img
            src={images.torcida}
            alt=""
            loading="lazy"
            className="absolute inset-0 -z-20 size-full object-cover opacity-50"
          />
          <div className="hero-fade absolute inset-0 -z-10" />
          <div className="px-6 py-20 sm:px-14 sm:py-28">
            <p className="max-w-4xl font-display text-4xl leading-none font-extrabold uppercase sm:text-6xl">
              “Não importa o que aconteça, nunca vou te abandonar!”
            </p>
            <Link to="/torcida" className={`${moreLink} mt-8`}>
              Conheça a Fiel Torcida <ArrowRight className="size-4" />
            </Link>
          </div>
        </section>
      </Container>
    </>
  );
}
