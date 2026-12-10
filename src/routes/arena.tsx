import { createFileRoute } from "@tanstack/react-router";
import { Container, PageHero, SectionHeading, cardClass } from "@/components/site/ui";
import { images } from "@/data/images";
import { pageMeta } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/arena")({
  head: () => ({
    meta: pageMeta(
      "Neo Química Arena",
      "A casa do Corinthians em Itaquera: história da construção, capacidade, curiosidades e momentos históricos da Neo Química Arena.",
    ),
  }),
  component: Arena,
});

const facts = [
  { value: "2014", label: "Ano de inauguração" },
  { value: "~49 mil", label: "Lugares" },
  { value: "Itaquera", label: "Zona Leste de São Paulo" },
  { value: "6", label: "Jogos da Copa de 2014" },
];

const moments = [
  {
    date: "30 de maio de 2011",
    title: "Início das obras",
    text: "Começa a construção do estádio em Itaquera, realizando o sonho antigo da casa própria.",
  },
  {
    date: "10 de maio de 2014",
    title: "Inauguração",
    text: "A arena é aberta ao público com uma festa que reuniu ídolos de várias gerações do clube.",
  },
  {
    date: "12 de junho de 2014",
    title: "Abertura da Copa do Mundo",
    text: "O estádio recebe Brasil 3 x 1 Croácia, jogo de abertura do Mundial. Ao todo foram seis partidas, incluindo uma semifinal.",
  },
  {
    date: "2016",
    title: "Jogos Olímpicos",
    text: "A arena é uma das sedes do futebol nos Jogos Olímpicos do Rio.",
  },
  {
    date: "2020",
    title: "Neo Química Arena",
    text: "O estádio passa a se chamar Neo Química Arena.",
  },
];

const curiosities = [
  "A fachada leste tem um dos maiores painéis de LED em estádios do mundo.",
  "O projeto é do arquiteto Aníbal Coutinho.",
  "A estação Corinthians-Itaquera do metrô fica ao lado da arena.",
  "A fachada oeste é coberta por vidro e dá vista para o gramado a partir do prédio principal.",
];

function Arena() {
  return (
    <>
      <PageHero
        eyebrow="A casa do povo"
        title="Neo Química Arena"
        description="Em Itaquera, na Zona Leste de São Paulo, o estádio onde a Fiel faz a diferença."
        image={images.arenaNoite}
      />
      <Container className="space-y-20 pt-12">
        <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {facts.map((f) => (
            <div key={f.label} className={cn(cardClass, "p-6")}>
              <p className="font-display text-5xl font-extrabold">{f.value}</p>
              <p className="mt-1 text-sm text-muted-foreground">{f.label}</p>
            </div>
          ))}
        </section>

        <section className="grid gap-8 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Construção" title="Do sonho à inauguração" />
            <p className="text-muted-foreground">
              Por décadas o Corinthians mandou seus jogos no Pacaembu e sonhou com um estádio à altura
              da sua torcida. As obras em Itaquera começaram em 2011 e a arena foi inaugurada em maio
              de 2014, a tempo de receber a abertura da Copa do Mundo.
            </p>
            <p className="mt-3 text-muted-foreground">
              Desde então é ali, colada no metrô e no coração da Zona Leste, que a Fiel empurra o
              time do primeiro ao último minuto.
            </p>
          </div>
          <figure className="overflow-hidden rounded-2xl border border-border">
            <img
              src={images.arenaInterna}
              alt="Arquibancadas cheias em noite de jogo (imagem ilustrativa)"
              loading="lazy"
              className="aspect-[3/2] size-full object-cover"
            />
            <figcaption className="px-4 py-2 text-xs text-muted-foreground">Imagem ilustrativa</figcaption>
          </figure>
        </section>

        <section>
          <SectionHeading eyebrow="Linha do tempo" title="Momentos históricos" />
          <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {moments.map((m) => (
              <li key={m.title} className={cn(cardClass, "p-6")}>
                <p className="text-xs font-semibold tracking-wider text-brand uppercase">{m.date}</p>
                <h3 className="mt-2 text-3xl font-bold">{m.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground">{m.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="grid gap-8 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Você sabia?" title="Curiosidades" />
            <ul className="space-y-3">
              {curiosities.map((c) => (
                <li key={c} className="flex gap-3 border-b border-border pb-3">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-brand" />
                  <span className="text-muted-foreground">{c}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading eyebrow="Arquibancada" title="A torcida na arena" />
            <p className="text-muted-foreground">
              Bandeiras, mosaicos e canto do aquecimento ao apito final: em casa, a Fiel transforma
              cada jogo em festa. O setor norte concentra as torcidas organizadas e dita o ritmo das
              arquibancadas.
            </p>
            <img
              src={images.mosaico}
              alt="Mosaico alvinegro na arquibancada (imagem ilustrativa)"
              loading="lazy"
              className="mt-6 aspect-[3/2] w-full rounded-2xl border border-border object-cover"
            />
          </div>
        </section>
      </Container>
    </>
  );
}
