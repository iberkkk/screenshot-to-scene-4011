import { createFileRoute } from "@tanstack/react-router";
import { Award, Globe, Medal, Shield, Star, Trophy, type LucideIcon } from "lucide-react";
import { Container, PageHero, cardClass } from "@/components/site/ui";
import { images } from "@/data/images";
import { titles, type Title } from "@/data/titulos";
import { pageMeta } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/titulos")({
  head: () => ({
    meta: pageMeta(
      "Títulos e conquistas",
      "Mundial de Clubes, Libertadores, Brasileiro, Copa do Brasil, Paulista e Recopa: os principais títulos do Corinthians e os anos de cada conquista.",
    ),
  }),
  component: Titulos,
});

const icons: Record<Title["icon"], LucideIcon> = {
  globe: Globe,
  trophy: Trophy,
  star: Star,
  shield: Shield,
  medal: Medal,
  award: Award,
};

function Titulos() {
  return (
    <>
      <PageHero
        eyebrow="Sala de troféus"
        title="Títulos e conquistas"
        description="As principais taças da história do Corinthians, com o ano de cada conquista."
        image={images.trofeu}
      />
      <Container className="pt-12">
        <div className="grid gap-6 md:grid-cols-2">
          {titles.map((t) => {
            const Icon = icons[t.icon];
            return (
              <article key={t.id} className={cn(cardClass, "flex flex-col gap-5 p-6 sm:p-8")}>
                <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4">
                  <div className="min-w-0">
                    <span className="inline-flex size-12 items-center justify-center rounded-full border border-border bg-secondary">
                      <Icon className="size-6" />
                    </span>
                    <h2 className="mt-4 text-4xl font-bold">{t.name}</h2>
                  </div>
                  <p className="font-display text-8xl leading-none font-extrabold text-brand">
                    {t.years.length}
                  </p>
                </div>
                <p className="text-muted-foreground">{t.description}</p>
                <ul className="flex flex-wrap gap-2">
                  {t.years.map((y) => (
                    <li
                      key={y}
                      className="rounded-sm border border-border px-2 py-1 font-display text-lg font-semibold tabular-nums"
                    >
                      {y}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
        <p className="mt-6 text-sm text-muted-foreground">Lista conferida até a temporada de 2025.</p>
      </Container>
    </>
  );
}
