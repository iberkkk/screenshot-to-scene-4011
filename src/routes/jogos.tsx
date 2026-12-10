import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { RouteError, RouteNotFound } from "@/components/site/route-states";
import { Container, DemoNotice, EmptyState, MatchCard, PageHero, SectionHeading } from "@/components/site/ui";
import { images } from "@/data/images";
import { siteContentQuery } from "@/lib/queries";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/jogos")({
  loader: ({ context }) => context.queryClient.ensureQueryData(siteContentQuery),
  head: () => ({
    meta: pageMeta(
      "Jogos e calendário",
      "Próximas partidas do Corinthians com data, horário, adversário, campeonato e local, além dos últimos resultados.",
    ),
  }),
  component: Jogos,
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
});

function Jogos() {
  const { matches } = useSuspenseQuery(siteContentQuery).data;
  const upcoming = matches.filter((m) => m.score_corinthians === null);
  const results = matches.filter((m) => m.score_corinthians !== null).reverse();

  return (
    <>
      <PageHero
        eyebrow="Calendário"
        title="Jogos"
        description="A agenda do Timão e os resultados das últimas partidas."
        image={images.lance}
      />
      <Container className="space-y-16 pt-12">
        {matches.some((m) => m.is_demo) ? (
          <DemoNotice>
            os jogos marcados como fictícios — adversários, datas e placares — são exemplos, não a
            agenda real. Cadastre os jogos verdadeiros na área de administração.
          </DemoNotice>
        ) : null}
        <section>
          <SectionHeading eyebrow="Agenda" title="Próximas partidas" />
          {upcoming.length ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {upcoming.map((m) => (
                <MatchCard key={m.id} match={m} />
              ))}
            </div>
          ) : (
            <EmptyState>Nenhum jogo agendado no momento.</EmptyState>
          )}
        </section>
        <section>
          <SectionHeading eyebrow="Placar" title="Resultados" />
          {results.length ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((m) => (
                <MatchCard key={m.id} match={m} />
              ))}
            </div>
          ) : (
            <EmptyState>Nenhum resultado registrado ainda.</EmptyState>
          )}
        </section>
      </Container>
    </>
  );
}
