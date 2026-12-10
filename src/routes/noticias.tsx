import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { RouteError, RouteNotFound } from "@/components/site/route-states";
import { Container, DemoNotice, EmptyState, NewsCard, PageHero } from "@/components/site/ui";
import { images } from "@/data/images";
import { newsCategories } from "@/lib/content.schema";
import { siteContentQuery } from "@/lib/queries";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/noticias")({
  validateSearch: (search: Record<string, unknown>): { categoria?: string } => {
    const c = search["categoria"];
    return typeof c === "string" && c ? { categoria: c } : {};
  },
  loader: ({ context }) => context.queryClient.ensureQueryData(siteContentQuery),
  head: () => ({
    meta: pageMeta(
      "Notícias",
      "Últimas notícias do Corinthians: contratações, jogadores, bastidores, partidas e mercado da bola.",
    ),
  }),
  component: Noticias,
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
});

const chip =
  "rounded-full border border-border px-4 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:border-brand hover:text-foreground data-[active=true]:border-primary data-[active=true]:bg-primary data-[active=true]:text-primary-foreground";

function Noticias() {
  const { news } = useSuspenseQuery(siteContentQuery).data;
  const { categoria } = Route.useSearch();
  const shown = categoria ? news.filter((n) => n.category === categoria) : news;

  return (
    <>
      <PageHero
        eyebrow="Fique por dentro"
        title="Notícias"
        description="Contratações, jogadores, bastidores, partidas e mercado da bola."
        image={images.arenaInterna}
      />
      <Container className="space-y-8 pt-12">
        {news.some((n) => n.is_demo) ? (
          <DemoNotice>
            as notícias marcadas como fictícias são exemplos de layout, não fatos reais. Publique as
            notícias verdadeiras na área de administração.
          </DemoNotice>
        ) : null}
        <nav aria-label="Categorias" className="flex flex-wrap gap-2">
          <Link to="/noticias" className={chip} data-active={!categoria}>
            Todas
          </Link>
          {newsCategories.map((c) => (
            <Link key={c} to="/noticias" search={{ categoria: c }} className={chip} data-active={categoria === c}>
              {c}
            </Link>
          ))}
        </nav>
        {shown.length ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((n) => (
              <NewsCard key={n.id} item={n} />
            ))}
          </div>
        ) : (
          <EmptyState>Nenhuma notícia nesta categoria.</EmptyState>
        )}
      </Container>
    </>
  );
}
