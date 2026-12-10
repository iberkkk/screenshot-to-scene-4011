import { z } from "zod";

export const fanMessageSchema = z.object({
  name: z.string().trim().min(2, "Informe seu nome").max(60, "Nome muito longo"),
  city: z.string().trim().max(60, "Cidade muito longa"),
  message: z
    .string()
    .trim()
    .min(3, "Escreva sua mensagem")
    .max(400, "A mensagem pode ter até 400 caracteres"),
});

export type FanMessageInput = z.infer<typeof fanMessageSchema>;

export type FanMessage = {
  id: string;
  name: string;
  city: string | null;
  message: string;
  created_at: string;
};
