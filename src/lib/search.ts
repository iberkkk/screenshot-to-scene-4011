import type { NewsItem, Player } from "./content.schema";

export const normalize = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();

export function searchSite<N extends Pick<NewsItem, "title" | "summary" | "category">, P extends Pick<Player, "name" | "position" | "role" | "nationality" | "number">>(
  query: string,
  news: N[],
  players: P[],
): { news: N[]; players: P[] } {
  const q = normalize(query);
  if (!q) return { news: [], players: [] };
  return {
    news: news.filter((n) => normalize(`${n.title} ${n.summary} ${n.category}`).includes(q)),
    players: players.filter((p) =>
      normalize(`${p.name} ${p.position} ${p.role} ${p.nationality} ${p.number}`).includes(q),
    ),
  };
}
