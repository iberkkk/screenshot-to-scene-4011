// Every picture on the site. All of them are illustrative (AI-generated), not real photos.
import arenaNoite from "@/assets/arena-noite.jpg.asset.json";
import arenaInterna from "@/assets/arena-interna.jpg.asset.json";
import torcida from "@/assets/torcida.jpg.asset.json";
import mosaico from "@/assets/mosaico.jpg.asset.json";
import comemoracao from "@/assets/comemoracao.jpg.asset.json";
import timeAntigo from "@/assets/time-antigo.jpg.asset.json";
import lampiao from "@/assets/lampiao.jpg.asset.json";
import treino from "@/assets/treino.jpg.asset.json";
import lance from "@/assets/lance.jpg.asset.json";
import trofeu from "@/assets/trofeu.jpg.asset.json";
import escudo from "@/assets/escudo.png.asset.json";

export const crestUrl = escudo.url;

export const images = {
  arenaNoite: arenaNoite.url,
  arenaInterna: arenaInterna.url,
  torcida: torcida.url,
  mosaico: mosaico.url,
  comemoracao: comemoracao.url,
  timeAntigo: timeAntigo.url,
  lampiao: lampiao.url,
  treino: treino.url,
  lance: lance.url,
  trofeu: trofeu.url,
} as const;

export type ImageKey = keyof typeof images;

export const imageLabels: Record<ImageKey, string> = {
  arenaNoite: "Arena à noite",
  arenaInterna: "Arena por dentro",
  torcida: "Torcida com bandeiras",
  mosaico: "Mosaico na arquibancada",
  comemoracao: "Comemoração com taça",
  timeAntigo: "Time antigo",
  lampiao: "Rua com lampião",
  treino: "Treino",
  lance: "Lance de jogo",
  trofeu: "Troféu",
};

// A stored image value is either a key of `images` or a full https URL.
export function resolveImage(value: string): string {
  if (value.startsWith("https://")) return value;
  return (images as Record<string, string>)[value] ?? images.arenaNoite;
}
