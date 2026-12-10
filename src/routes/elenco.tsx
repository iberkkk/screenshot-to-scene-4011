import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { RouteError, RouteNotFound } from "@/components/site/route-states";
import { Container, DemoNotice, EmptyState, PageHero, PlayerCard, SectionHeading } from "@/components/site/ui";
import { images } from "@/data/images";
import { positions } from "@/lib/content.schema";
import { siteContentQuery } from "@/lib/queries";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/elenco")({
  loader: ({ context }) => context.queryClient.ensureQueryData(siteContentQuery),
  head: () => ({
    meta: pageMeta(
      "Elenco",
      "Goleiros, defensores, meio-campistas e atacantes do elenco masculino do Corinthians.",
    ),
  }),
  component: Elenco,
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
});

function Elenco() {
  const { players } = useSuspenseQuery(siteContentQuery).data;
  return (
    <>
      <PageHero
        eyebrow="Futebol masculino"
        title="Elenco"
        description="Os jogadores do Timão, organizados por posição."
        image={images.treino}
      />
      <Container className="space-y-16 pt-12">
        {players.some((p) => p.is_demo) ? (
          <DemoNotice>
            os jogadores marcados como fictícios são exemplos e não fazem parte do elenco real.
            Cadastre o elenco verdadeiro na área de administração.
          </DemoNotice>
        ) : null}
        {players.length === 0 ? <EmptyState>Nenhum jogador cadastrado ainda.</EmptyState> : null}
        {positions.map((position) => {
          const group = players.filter((p) => p.position === position);
          if (!group.length) return null;
          return (
            <section key={position}>
              <SectionHeading eyebrow={`${group.length} jogadores`} title={position} />
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {group.map((p) => (
                  <PlayerCard key={p.id} player={p} />
                ))}
              </div>
            </section>
          );
        })}
      </Container>
    </>
  );
}
