import { describe, expect, it } from "vitest";
import { searchSite } from "@/lib/search";

const news = [
  { title: "Clube anuncia reforço", summary: "Meio-campo", category: "Contratações" },
  { title: "Treino da manhã", summary: "Bastidores do CT", category: "Bastidores" },
];
const players = [
  { name: "José Um", position: "Goleiros", role: "Goleiro", nationality: "Brasil", number: 1 },
  { name: "João Nove", position: "Atacantes", role: "Centroavante", nationality: "Peru", number: 9 },
];

describe("searchSite", () => {
  it("finds news and players ignoring accents and case", () => {
    expect(searchSite("CONTRATACOES", news, players).news).toEqual([news[0]]);
    expect(searchSite("joao", news, players).players).toEqual([players[1]]);
    expect(searchSite("goleiro", news, players).players).toEqual([players[0]]);
  });

  it("returns nothing for an empty query", () => {
    expect(searchSite("   ", news, players)).toEqual({ news: [], players: [] });
  });
});
