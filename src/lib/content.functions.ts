import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { deleteInput, saveInput, type Match, type NewsItem, type Player } from "./content.schema";
import { createPublicClient } from "./supabase-public.server";

export type SiteContent = { news: NewsItem[]; players: Player[]; matches: Match[] };

// Public read of everything the admin can edit. The lists are small, so one call feeds every page.
export const getSiteContent = createServerFn({ method: "GET" }).handler(
  async (): Promise<SiteContent> => {
    const db = createPublicClient();
    const [news, players, matches] = await Promise.all([
      db
        .from("news")
        .select("id, title, summary, category, image, published_at, is_demo")
        .order("published_at", { ascending: false })
        .limit(200),
      db
        .from("players")
        .select("id, name, number, position, role, nationality, age, height, foot, bio, is_demo")
        .order("number")
        .limit(200),
      db
        .from("matches")
        .select(
          "id, opponent, competition, match_at, venue, is_home, score_corinthians, score_opponent, is_demo",
        )
        .order("match_at")
        .limit(300),
    ]);
    for (const r of [news, players, matches]) {
      if (r.error) console.error("getSiteContent", r.error.message);
    }
    return { news: news.data ?? [], players: players.data ?? [], matches: matches.data ?? [] };
  },
);

export const getIsAdmin = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data, error } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    if (error) console.error("getIsAdmin", error.message);
    return { isAdmin: data === true };
  });

const DENIED = "Sua conta não tem permissão para alterar o conteúdo.";

// Writes run as the signed-in user, so the database only accepts them from administrators.
export const saveContent = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => saveInput.parse(d))
  .handler(async ({ data, context }) => {
    const db = context.supabase;
    let result;
    if (data.table === "news") {
      result = data.id
        ? await db.from("news").update(data.values).eq("id", data.id).select("id")
        : await db.from("news").insert(data.values).select("id");
    } else if (data.table === "players") {
      result = data.id
        ? await db.from("players").update(data.values).eq("id", data.id).select("id")
        : await db.from("players").insert(data.values).select("id");
    } else {
      result = data.id
        ? await db.from("matches").update(data.values).eq("id", data.id).select("id")
        : await db.from("matches").insert(data.values).select("id");
    }
    if (result.error || result.data.length === 0) {
      if (result.error) console.error("saveContent", result.error.message);
      throw new Error(DENIED);
    }
    return { ok: true };
  });

export const deleteContent = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => deleteInput.parse(d))
  .handler(async ({ data, context }) => {
    const { data: rows, error } = await context.supabase
      .from(data.table)
      .delete()
      .eq("id", data.id)
      .select("id");
    if (error || rows.length === 0) {
      if (error) console.error("deleteContent", error.message);
      throw new Error(DENIED);
    }
    return { ok: true };
  });
