import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Container, PageHero, SectionHeading, cardClass } from "@/components/site/ui";
import { founders, timeline } from "@/data/historia";
import { images } from "@/data/images";
import { pageMeta } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/historia")({
  head: () => ({
    meta: pageMeta(
      "História do Corinthians",
      "Da fundação em 1º de setembro de 1910, no Bom Retiro, aos títulos mundiais: a história do Corinthians em uma linha do tempo.",
    ),
  }),
  component: Historia,
});

function Timeline() {
  const [index, setIndex] = useState(0);
  const event = timeline[index] ?? timeline[0];
  if (!event) return null;
  const go = (i: number) => setIndex((i + timeline.length) % timeline.length);

  return (
    <div>
      <div role="tablist" aria-label="Anos" className="flex gap-2 overflow-x-auto pb-3">
        {timeline.map((e, i) => (
          <button
            key={e.year}
            type="button"
            role="tab"
            aria-selected={i === index}
            onClick={() => setIndex(i)}
            className={cn(
              "shrink-0 rounded-md border px-4 py-2 font-display text-2xl font-bold transition-colors",
              i === index
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border text-muted-foreground hover:border-brand hover:text-foreground",
            )}
          >
            {e.year}
          </button>
        ))}
      </div>
      <div
        key={event.year}
        role="tabpanel"
        className="animate-rise mt-4 grid overflow-hidden rounded-2xl border border-border bg-card md:grid-cols-2"
      >
        <div className="relative aspect-[3/2] md:aspect-auto md:min-h-96">
          <img src={event.image} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
          <span className="absolute bottom-3 left-3 rounded-sm bg-background/80 px-2 py-1 text-[11px] tracking-wider text-muted-foreground uppercase">
            Imagem ilustrativa
          </span>
        </div>
        <div className="flex flex-col justify-center gap-4 p-6 sm:p-10">
          <p className="font-display text-8xl leading-none font-extrabold text-brand">{event.year}</p>
          <h3 className="text-4xl font-bold">{event.title}</h3>
          <p className="text-muted-foreground">{event.text}</p>
          <div className="mt-4 flex gap-2">
            <button
              type="button"
              aria-label="Momento anterior"
              onClick={() => go(index - 1)}
              className="inline-flex size-11 items-center justify-center rounded-full border border-border transition-colors hover:border-brand"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              type="button"
              aria-label="Próximo momento"
              onClick={() => go(index + 1)}
              className="inline-flex size-11 items-center justify-center rounded-full border border-border transition-colors hover:border-brand"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Historia() {
  return (
    <>
      <PageHero
        eyebrow="Desde 1910"
        title="A história do time do povo"
        description="Nascido entre operários do Bom Retiro, o Corinthians cresceu junto com São Paulo e virou uma das maiores paixões do Brasil."
        image={images.lampiao}
      />
      <Container className="space-y-24 pt-16">
        <section className="grid gap-6 md:grid-cols-3">
          <article className={cn(cardClass, "p-6 md:col-span-2")}>
            <h2 className="text-4xl font-bold">A fundação</h2>
            <p className="mt-4 text-muted-foreground">
              Na noite de 1º de setembro de 1910, cinco operários do Bom Retiro se reuniram sob a luz
              de um lampião, na esquina das ruas José Paulino e Cônego Martins, e decidiram criar um
              clube de futebol aberto a todos — numa época em que o esporte era restrito à elite.
            </p>
            <p className="mt-3 text-muted-foreground">
              O alfaiate Miguel Battaglia foi o primeiro presidente e deixou a frase que define o
              clube até hoje: “O Corinthians vai ser o time do povo, e o povo é quem vai fazer o
              time.”
            </p>
          </article>
          <article className={cn(cardClass, "p-6")}>
            <h2 className="text-4xl font-bold">Os fundadores</h2>
            <ul className="mt-4 space-y-2">
              {founders.map((f) => (
                <li key={f} className="flex items-center gap-3 border-b border-border pb-2 last:border-0">
                  <span className="size-1.5 rounded-full bg-brand" />
                  {f}
                </li>
              ))}
            </ul>
          </article>
          <article className={cn(cardClass, "p-6 md:col-span-3")}>
            <h2 className="text-4xl font-bold">A origem do nome</h2>
            <p className="mt-4 max-w-4xl text-muted-foreground">
              O nome é uma homenagem ao Corinthian Football Club, equipe amadora de Londres que
              excursionou pelo Brasil em 1910 e encantou quem a viu jogar. Os fundadores adotaram o
              nome e acrescentaram “Paulista” para marcar a origem do novo clube.
            </p>
          </article>
        </section>

        <section>
          <SectionHeading eyebrow="Linha do tempo" title="Momentos inesquecíveis" />
          <Timeline />
        </section>
      </Container>
    </>
  );
}
