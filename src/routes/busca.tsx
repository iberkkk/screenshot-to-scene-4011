import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { RouteError, RouteNotFound } from "@/components/site/route-states";
import { Container, EmptyState, NewsCard, PlayerCard, SectionHeading } from "@/components/site/ui";
import { siteContentQuery } from "@/lib/queries";
import { searchSite } from "@/lib/search";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/busca")({
  validateSearch: (search: Record<string, unknown>): { q?: string } => {
    const q = search["q"];
    return typeof q === "string" && q ? { q } : {};
  },
  loader: ({ context }) => context.queryClient.ensureQueryData(siteContentQuery),
  head: () => ({
    meta: [
      ...pageMeta("Busca", "Encontre notícias e jogadores do Corinthians no Portal do Timão."),
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Busca,
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
});

function Busca() {
  const { q = "" } = Route.useSearch();
  const { data } = useSuspenseQuery(siteContentQuery);
  const result = searchSite(q, data.news, data.players);
  const total = result.news.length + result.players.length;

  return (
    <Container className="space-y-12 pt-14">
      <header>
        <p className="text-xs font-semibold tracking-[0.25em] text-muted-foreground uppercase">Busca</p>
        <h1 className="mt-2 text-5xl font-extrabold sm:text-6xl">
          {q ? `Resultados para “${q}”` : "O que você procura?"}
        </h1>
        <p className="mt-3 text-muted-foreground">
          {q
            ? `${total} ${total === 1 ? "resultado encontrado" : "resultados encontrados"}`
            : "Use o campo de busca no topo para encontrar notícias e jogadores."}
        </p>
      </header>
      {q && total === 0 ? <EmptyState>Nada encontrado. Tente outra palavra.</EmptyState> : null}
      {result.players.length ? (
        <section>
          <SectionHeading eyebrow="Elenco" title="Jogadores" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {result.players.map((p) => (
              <PlayerCard key={p.id} player={p} />
            ))}
          </div>
        </section>
      ) : null}
      {result.news.length ? (
        <section>
          <SectionHeading eyebrow="Portal" title="Notícias" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {result.news.map((n) => (
              <NewsCard key={n.id} item={n} />
            ))}
          </div>
        </section>
      ) : null}
    </Container>
  );
}
