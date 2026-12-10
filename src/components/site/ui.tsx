import type { ReactNode } from "react";
import { CalendarDays, Clock, MapPin } from "lucide-react";
import { crestUrl, resolveImage } from "@/data/images";
import type { Match, NewsItem, Player } from "@/lib/content.schema";
import { formatDate, formatShortDate, formatTime } from "@/lib/format";
import { cn } from "@/lib/utils";

export function Crest({ className, priority }: { className?: string; priority?: boolean }) {
  return (
    <img
      src={crestUrl}
      alt="Escudo do Sport Club Corinthians Paulista"
      width={500}
      height={500}
      {...(priority ? {} : { loading: "lazy" as const })}
      className={cn("crest-outline object-contain", className)}
    />
  );
}

export function DemoBadge({ className, label = "Dado fictício" }: { className?: string; label?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-sm border border-brand/60 bg-brand/15 px-1.5 py-0.5 text-[10px] font-semibold tracking-wider text-foreground uppercase",
        className,
      )}
    >
      {label}
    </span>
  );
}

export function DemoNotice({ children }: { children: ReactNode }) {
  return (
    <p className="rounded-lg border border-brand/50 bg-brand/10 px-4 py-3 text-sm text-foreground">
      <strong className="font-semibold">Atenção:</strong> {children}
    </p>
  );
}

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8", className)}>{children}</div>;
}

export function SectionHeading({
  eyebrow,
  title,
  action,
}: {
  eyebrow?: string;
  title: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div className="min-w-0">
        {eyebrow ? (
          <p className="mb-2 flex items-center gap-2 text-xs font-semibold tracking-[0.25em] text-muted-foreground uppercase">
            <span className="h-px w-8 bg-brand" />
            {eyebrow}
          </p>
        ) : null}
        <h2 className="text-4xl font-bold sm:text-5xl">{title}</h2>
      </div>
      {action}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  description,
  image,
}: {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
}) {
  return (
    <section className="relative isolate overflow-hidden border-b border-border">
      <img
        src={image}
        alt=""
        fetchPriority="high"
        width={1536}
        height={1024}
        className="absolute inset-0 -z-20 size-full object-cover opacity-60"
      />
      <div className="hero-fade absolute inset-0 -z-10" />
      <Container className="animate-rise py-20 sm:py-28">
        <p className="mb-3 flex items-center gap-2 text-xs font-semibold tracking-[0.25em] text-muted-foreground uppercase">
          <span className="h-px w-8 bg-brand" />
          {eyebrow}
        </p>
        <h1 className="max-w-4xl text-5xl font-extrabold sm:text-7xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-base text-muted-foreground sm:text-lg">{description}</p>
      </Container>
    </section>
  );
}

export const cardClass = "card-lift overflow-hidden rounded-xl border border-border bg-card";

export function NewsCard({ item }: { item: NewsItem }) {
  return (
    <article className={cn(cardClass, "group flex flex-col")}>
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={resolveImage(item.image)}
          alt=""
          loading="lazy"
          className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute top-3 left-3 rounded-sm bg-background/85 px-2 py-1 text-[11px] font-semibold tracking-wider uppercase backdrop-blur-sm">
          {item.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          <time dateTime={item.published_at}>{formatDate(item.published_at)}</time>
          {item.is_demo ? <DemoBadge label="Notícia fictícia" /> : null}
        </div>
        <h3 className="text-2xl leading-tight font-bold">{item.title}</h3>
        <p className="text-sm text-muted-foreground">{item.summary}</p>
      </div>
    </article>
  );
}

function TeamSide({ name, isCorinthians }: { name: string; isCorinthians: boolean }) {
  return (
    <div className="flex min-w-0 flex-1 flex-col items-center gap-2 text-center">
      {isCorinthians ? (
        <Crest className="size-14" />
      ) : (
        <div className="stripes flex size-14 items-center justify-center rounded-full border border-border font-display text-xl font-bold text-muted-foreground">
          {name.slice(0, 1).toUpperCase()}
        </div>
      )}
      <span className="w-full truncate font-display text-lg font-semibold uppercase">{name}</span>
    </div>
  );
}

export function MatchCard({ match }: { match: Match }) {
  const played = match.score_corinthians !== null && match.score_opponent !== null;
  const home = match.is_home ? "Corinthians" : match.opponent;
  const away = match.is_home ? match.opponent : "Corinthians";
  const homeScore = match.is_home ? match.score_corinthians : match.score_opponent;
  const awayScore = match.is_home ? match.score_opponent : match.score_corinthians;
  return (
    <article className={cn(cardClass, "flex flex-col gap-5 p-5")}>
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="font-semibold tracking-wider text-muted-foreground uppercase">
          {match.competition}
        </span>
        {match.is_demo ? <DemoBadge label="Jogo fictício" /> : null}
      </div>
      <div className="flex items-center gap-3">
        <TeamSide name={home} isCorinthians={match.is_home} />
        <div className="shrink-0 font-display text-4xl font-extrabold tabular-nums">
          {played ? (
            <span>
              {homeScore} <span className="text-brand">–</span> {awayScore}
            </span>
          ) : (
            <span className="text-2xl text-muted-foreground">X</span>
          )}
        </div>
        <TeamSide name={away} isCorinthians={!match.is_home} />
      </div>
      <dl className="grid gap-2 border-t border-border pt-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <CalendarDays className="size-4 shrink-0" />
          <dd className="capitalize">{formatShortDate(match.match_at)}</dd>
          <Clock className="ml-3 size-4 shrink-0" />
          <dd>{formatTime(match.match_at)}</dd>
        </div>
        <div className="flex min-w-0 items-center gap-2">
          <MapPin className="size-4 shrink-0" />
          <dd className="truncate">{match.venue || "Local a definir"}</dd>
        </div>
      </dl>
    </article>
  );
}

export function PlayerCard({ player }: { player: Player }) {
  return (
    <article className={cn(cardClass, "group flex flex-col")}>
      <div className="stripes relative flex aspect-[4/3] items-end justify-between overflow-hidden bg-secondary p-4">
        <span className="font-display text-8xl leading-none font-extrabold text-foreground/90 transition-transform duration-300 group-hover:scale-110">
          {player.number}
        </span>
        <Crest className="size-12 opacity-80" />
        {player.is_demo ? <DemoBadge className="absolute top-3 left-3" label="Jogador fictício" /> : null}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div>
          <p className="text-xs font-semibold tracking-wider text-brand uppercase">{player.role}</p>
          <h3 className="mt-1 text-2xl font-bold">{player.name}</h3>
        </div>
        <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
          {[
            ["Nacionalidade", player.nationality],
            ["Idade", player.age ? `${player.age} anos` : "—"],
            ["Altura", player.height || "—"],
            ["Pé", player.foot || "—"],
          ].map(([label, value]) => (
            <div key={label}>
              <dt className="text-xs text-muted-foreground">{label}</dt>
              <dd className="font-medium">{value}</dd>
            </div>
          ))}
        </dl>
        {player.bio ? <p className="text-sm text-muted-foreground">{player.bio}</p> : null}
      </div>
    </article>
  );
}

export function EmptyState({ children }: { children: ReactNode }) {
  return (
    <p className="rounded-xl border border-dashed border-border px-6 py-10 text-center text-muted-foreground">
      {children}
    </p>
  );
}
