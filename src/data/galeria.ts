import { images } from "./images";

export type GalleryCategory =
  | "Jogadores"
  | "Torcida"
  | "Estádio"
  | "Comemorações"
  | "Jogos históricos";

export type GalleryItem = { id: string; src: string; title: string; category: GalleryCategory };

export const galleryCategories: GalleryCategory[] = [
  "Jogadores",
  "Torcida",
  "Estádio",
  "Comemorações",
  "Jogos históricos",
];

// Todas as imagens são ilustrativas (geradas por IA), não fotos reais.
export const gallery: GalleryItem[] = [
  { id: "g1", src: images.arenaNoite, title: "A arena iluminada em noite de jogo", category: "Estádio" },
  { id: "g2", src: images.torcida, title: "Bandeiras e fumaça na arquibancada", category: "Torcida" },
  { id: "g3", src: images.lance, title: "A batida na bola", category: "Jogadores" },
  { id: "g4", src: images.comemoracao, title: "A taça erguida", category: "Comemorações" },
  { id: "g5", src: images.mosaico, title: "Mosaico alvinegro", category: "Torcida" },
  { id: "g6", src: images.timeAntigo, title: "Os primeiros anos", category: "Jogos históricos" },
  { id: "g7", src: images.arenaInterna, title: "Casa cheia", category: "Estádio" },
  { id: "g8", src: images.treino, title: "Manhã de treino", category: "Jogadores" },
  { id: "g9", src: images.trofeu, title: "O troféu no gramado", category: "Comemorações" },
  { id: "g10", src: images.lampiao, title: "A luz do lampião, 1910", category: "Jogos históricos" },
];
