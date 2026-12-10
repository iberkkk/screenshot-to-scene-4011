import { createServerFn } from "@tanstack/react-start";
import { fanMessageSchema, type FanMessage } from "./fan-messages.schema";
import { createPublicClient } from "./supabase-public.server";

export const listFanMessages = createServerFn({ method: "GET" }).handler(
  async (): Promise<{ messages: FanMessage[]; failed: boolean }> => {
    const { data, error } = await createPublicClient()
      .from("fan_messages")
      .select("id, name, city, message, created_at")
      .order("created_at", { ascending: false })
      .limit(60);
    if (error) {
      console.error("listFanMessages", error.message);
      return { messages: [], failed: true };
    }
    return { messages: data, failed: false };
  },
);

export const postFanMessage = createServerFn({ method: "POST" })
  .inputValidator((d) => fanMessageSchema.parse(d))
  .handler(async ({ data }) => {
    const { error } = await createPublicClient()
      .from("fan_messages")
      .insert({ name: data.name, city: data.city || null, message: data.message });
    if (error) {
      console.error("postFanMessage", error.message);
      throw new Error("Não foi possível enviar sua mensagem. Tente de novo.");
    }
    return { ok: true };
  });
