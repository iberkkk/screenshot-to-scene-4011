import { z } from "zod";

export const newsCategories = [
  "Contratações",
  "Jogadores",
  "Bastidores",
  "Partidas",
  "Mercado da bola",
] as const;

export const positions = ["Goleiros", "Defensores", "Meio-campistas", "Atacantes"] as const;
export type Position = (typeof positions)[number];

export type NewsItem = {
  id: string;
  title: string;
  summary: string;
  category: string;
  image: string;
  published_at: string;
  is_demo: boolean;
};

export type Player = {
  id: string;
  name: string;
  number: number;
  position: string;
  role: string;
  nationality: string;
  age: number | null;
  height: string;
  foot: string;
  bio: string;
  is_demo: boolean;
};

export type Match = {
  id: string;
  opponent: string;
  competition: string;
  match_at: string;
  venue: string;
  is_home: boolean;
  score_corinthians: number | null;
  score_opponent: number | null;
  is_demo: boolean;
};

const text = (max: number, min = 0) => z.string().trim().min(min).max(max);
const isoDate = z.string().refine((v) => !Number.isNaN(Date.parse(v)), "Data inválida");
const score = z.number().int().min(0).max(99).nullable();

export const newsInput = z.object({
  title: text(160, 3),
  summary: text(600, 3),
  category: text(40, 2),
  image: text(500, 1),
  published_at: isoDate,
  is_demo: z.boolean(),
});

export const playerInput = z.object({
  name: text(80, 2),
  number: z.number().int().min(0).max(99),
  position: z.enum(positions),
  role: text(40),
  nationality: text(40),
  age: z.number().int().min(14).max(60).nullable(),
  height: text(12),
  foot: text(12),
  bio: text(600),
  is_demo: z.boolean(),
});

export const matchInput = z.object({
  opponent: text(80, 2),
  competition: text(80, 2),
  match_at: isoDate,
  venue: text(120),
  is_home: z.boolean(),
  score_corinthians: score,
  score_opponent: score,
  is_demo: z.boolean(),
});

const id = z.string().uuid().optional();

export const saveInput = z.discriminatedUnion("table", [
  z.object({ table: z.literal("news"), id, values: newsInput }),
  z.object({ table: z.literal("players"), id, values: playerInput }),
  z.object({ table: z.literal("matches"), id, values: matchInput }),
]);
export type SaveInput = z.infer<typeof saveInput>;

export const deleteInput = z.object({
  table: z.enum(["news", "players", "matches", "fan_messages"]),
  id: z.string().uuid(),
});
export type DeleteInput = z.infer<typeof deleteInput>;
