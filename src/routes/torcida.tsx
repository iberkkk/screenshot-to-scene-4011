import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useMutation, useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { RouteError, RouteNotFound } from "@/components/site/route-states";
import { Container, EmptyState, PageHero, SectionHeading, cardClass } from "@/components/site/ui";
import { images } from "@/data/images";
import { postFanMessage } from "@/lib/fan-messages.functions";
import { fanMessageSchema } from "@/lib/fan-messages.schema";
import { formatDate } from "@/lib/format";
import { fanMessagesQuery } from "@/lib/queries";
import { pageMeta } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/torcida")({
  loader: ({ context }) => context.queryClient.ensureQueryData(fanMessagesQuery),
  head: () => ({
    meta: pageMeta(
      "Fiel Torcida",
      "Frases, festas, mosaicos e momentos marcantes da Fiel Torcida do Corinthians — e um mural para deixar a sua mensagem.",
    ),
  }),
  component: Torcida,
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
});

const phrases = [
  "Aqui tem um bando de louco, louco por ti, Corinthians!",
  "Salve o Corinthians, o campeão dos campeões.",
  "Corinthians, minha vida, minha história, meu amor.",
  "O Corinthians vai ser o time do povo, e o povo é quem vai fazer o time.",
];

const moments = [
  {
    year: "1976",
    title: "A Invasão do Maracanã",
    text: "Dezenas de milhares de corinthianos pegam a estrada e dividem o Maracanã na semifinal do Brasileiro contra o Fluminense.",
  },
  {
    year: "1977",
    title: "O fim do jejum",
    text: "Depois de quase 23 anos sem títulos, a torcida que nunca abandonou o time toma as ruas de São Paulo.",
  },
  {
    year: "2012",
    title: "A invasão do Japão",
    text: "Milhares de torcedores atravessam o mundo para ver o Timão ser bicampeão mundial em Yokohama.",
  },
];

const inputClass =
  "w-full rounded-md border border-input bg-secondary/60 px-3 py-2.5 text-sm placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden";

function MessageForm() {
  const queryClient = useQueryClient();
  const send = useServerFn(postFanMessage);
  const [form, setForm] = useState({ name: "", city: "", message: "" });
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const mutation = useMutation({
    mutationFn: send,
    onSuccess: async () => {
      setForm({ name: "", city: "", message: "" });
      setSent(true);
      await queryClient.invalidateQueries({ queryKey: fanMessagesQuery.queryKey });
    },
    onError: () => setError("Não foi possível enviar sua mensagem. Tente de novo."),
  });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setSent(false);
    const parsed = fanMessageSchema.safeParse(form);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Confira os campos.");
      return;
    }
    setError(null);
    mutation.mutate({ data: parsed.data });
  };

  return (
    <form onSubmit={submit} className={cn(cardClass, "grid gap-4 p-6")} noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="fan-name" className="mb-1.5 block text-sm font-medium">
            Seu nome
          </label>
          <input
            id="fan-name"
            className={inputClass}
            maxLength={60}
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
        </div>
        <div>
          <label htmlFor="fan-city" className="mb-1.5 block text-sm font-medium">
            Cidade <span className="text-muted-foreground">(opcional)</span>
          </label>
          <input
            id="fan-city"
            className={inputClass}
            maxLength={60}
            value={form.city}
            onChange={(e) => setForm({ ...form, city: e.target.value })}
          />
        </div>
      </div>
      <div>
        <label htmlFor="fan-message" className="mb-1.5 block text-sm font-medium">
          Sua mensagem
        </label>
        <textarea
          id="fan-message"
          rows={4}
          maxLength={400}
          className={inputClass}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
        />
        <p className="mt-1 text-right text-xs text-muted-foreground">{form.message.length}/400</p>
      </div>
      {error ? (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      ) : null}
      {sent ? (
        <p role="status" className="text-sm">
          Mensagem enviada. Vai, Corinthians!
        </p>
      ) : null}
      <button
        type="submit"
        disabled={mutation.isPending}
        className="justify-self-start rounded-md bg-primary px-6 py-3 font-display text-lg font-bold tracking-wide text-primary-foreground uppercase transition-transform hover:-translate-y-0.5 disabled:opacity-60"
      >
        {mutation.isPending ? "Enviando..." : "Enviar mensagem"}
      </button>
    </form>
  );
}

function Torcida() {
  const { messages, failed } = useSuspenseQuery(fanMessagesQuery).data;
  return (
    <>
      <PageHero
        eyebrow="O 12º jogador"
        title="Fiel Torcida"
        description="“Não importa o que aconteça, nunca vou te abandonar!”"
        image={images.torcida}
      />
      <Container className="space-y-20 pt-12">
        <section>
          <SectionHeading eyebrow="Na voz da arquibancada" title="Frases históricas" />
          <div className="grid gap-4 md:grid-cols-2">
            {phrases.map((p) => (
              <blockquote
                key={p}
                className={cn(cardClass, "border-l-4 border-l-brand p-6 font-display text-3xl leading-tight font-bold uppercase")}
              >
                “{p}”
              </blockquote>
            ))}
          </div>
        </section>

        <section>
          <SectionHeading eyebrow="Festa" title="Mosaicos e arquibancadas" />
          <div className="grid gap-4 md:grid-cols-3">
            {[images.mosaico, images.torcida, images.arenaInterna].map((src) => (
              <figure key={src} className="card-lift overflow-hidden rounded-xl border border-border">
                <img src={src} alt="" loading="lazy" className="aspect-[3/2] size-full object-cover" />
                <figcaption className="px-4 py-2 text-xs text-muted-foreground">Imagem ilustrativa</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section>
          <SectionHeading eyebrow="Para sempre" title="Momentos marcantes" />
          <div className="grid gap-4 md:grid-cols-3">
            {moments.map((m) => (
              <article key={m.year} className={cn(cardClass, "p-6")}>
                <p className="font-display text-6xl font-extrabold text-brand">{m.year}</p>
                <h3 className="mt-2 text-3xl font-bold">{m.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground">{m.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-8 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Mural da Fiel" title="Deixe sua mensagem" />
            <MessageForm />
          </div>
          <div>
            <SectionHeading eyebrow={`${messages.length} mensagens`} title="O que a Fiel diz" />
            {failed ? (
              <EmptyState>Não foi possível carregar as mensagens agora.</EmptyState>
            ) : messages.length === 0 ? (
              <EmptyState>Ainda não há mensagens. Seja o primeiro a escrever!</EmptyState>
            ) : (
              <ul className="max-h-[36rem] space-y-3 overflow-y-auto pr-1">
                {messages.map((m) => (
                  <li key={m.id} className="rounded-xl border border-border bg-card p-5">
                    <p className="whitespace-pre-line">{m.message}</p>
                    <p className="mt-3 text-xs text-muted-foreground">
                      <strong className="font-semibold text-foreground">{m.name}</strong>
                      {m.city ? ` · ${m.city}` : ""} · {formatDate(m.created_at)}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </Container>
    </>
  );
}
