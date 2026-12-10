import { useEffect, useState, type FormEvent } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowUp, ArrowUpRight, Menu, Search } from "lucide-react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { navLinks, site, socialLinks } from "@/data/site";
import { Container, Crest } from "./ui";

function SearchBox({ onDone, id }: { onDone?: () => void; id: string }) {
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const value = q.trim();
    if (!value) return;
    void navigate({ to: "/busca", search: { q: value } });
    setQ("");
    onDone?.();
  };
  return (
    <form onSubmit={submit} role="search" className="relative w-full">
      <label htmlFor={id} className="sr-only">
        Buscar notícias e jogadores
      </label>
      <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
      <input
        id={id}
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Buscar notícias e jogadores"
        className="h-10 w-full rounded-full border border-input bg-secondary/60 pr-4 pl-9 text-sm placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
      />
    </form>
  );
}

const linkClass =
  "relative py-2 font-display text-[15px] font-semibold tracking-wider uppercase text-muted-foreground transition-colors hover:text-foreground after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-brand after:transition-transform hover:after:scale-x-100 data-[status=active]:text-foreground data-[status=active]:after:scale-x-100";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
      <Container className="flex h-16 items-center gap-4">
        <Link to="/" className="flex shrink-0 items-center gap-2.5" aria-label={`${site.name} — início`}>
          <Crest className="size-10" priority />
          <span className="font-display text-xl font-extrabold tracking-wide uppercase">
            Portal do <span className="text-brand">Timão</span>
          </span>
        </Link>
        <nav aria-label="Principal" className="ml-4 hidden items-center gap-5 xl:flex">
          {navLinks.map((l) => (
            <Link key={l.to} to={l.to} className={linkClass}>
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto hidden w-64 md:block">
          <SearchBox id="busca-topo" />
        </div>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <button
              type="button"
              aria-label="Abrir menu"
              className="ml-auto inline-flex size-10 items-center justify-center rounded-md border border-border md:ml-0 xl:hidden"
            >
              <Menu className="size-5" />
            </button>
          </SheetTrigger>
          <SheetContent side="right" className="w-80 border-border bg-background p-6">
            <SheetTitle className="font-display text-2xl uppercase">Menu</SheetTitle>
            <div className="mt-4">
              <SearchBox id="busca-menu" onDone={() => setOpen(false)} />
            </div>
            <nav aria-label="Menu" className="mt-6 flex flex-col">
              {navLinks.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className="border-b border-border py-3 font-display text-xl font-semibold tracking-wide uppercase text-muted-foreground data-[status=active]:text-foreground"
                >
                  {l.label}
                </Link>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
      </Container>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border bg-surface">
      <Container className="grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <Crest className="size-14" />
            <p className="font-display text-2xl font-extrabold uppercase">
              Portal do <span className="text-brand">Timão</span>
            </p>
          </div>
          <p className="mt-4 max-w-md text-sm text-muted-foreground">{site.description}</p>
          <p className="mt-6 font-display text-3xl font-extrabold uppercase">Vai, Corinthians! 🖤🤍</p>
        </div>
        <nav aria-label="Rodapé">
          <p className="mb-4 text-xs font-semibold tracking-[0.25em] text-muted-foreground uppercase">
            Navegue
          </p>
          <ul className="grid grid-cols-2 gap-2 text-sm">
            {navLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-muted-foreground transition-colors hover:text-foreground">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="mb-4 text-xs font-semibold tracking-[0.25em] text-muted-foreground uppercase">
            Redes oficiais do clube
          </p>
          <ul className="flex flex-wrap gap-2">
            {socialLinks.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-border px-3 py-1.5 text-sm transition-colors hover:border-brand hover:text-foreground"
                >
                  {s.label}
                  <ArrowUpRight className="size-3.5" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
      <div className="border-t border-border">
        <Container className="flex flex-wrap items-center justify-between gap-3 py-5 text-xs text-muted-foreground">
          <p>
            Site feito por torcedores, sem vínculo oficial com o Sport Club Corinthians Paulista. O
            escudo e as marcas pertencem ao clube. As imagens são ilustrativas.
          </p>
          <Link to="/admin" className="underline-offset-4 hover:text-foreground hover:underline">
            Área de administração
          </Link>
        </Container>
      </div>
    </footer>
  );
}

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (!visible) return null;
  return (
    <button
      type="button"
      aria-label="Voltar ao topo"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="animate-rise fixed right-5 bottom-5 z-40 inline-flex size-12 items-center justify-center rounded-full border border-border bg-primary text-primary-foreground shadow-lg transition-transform hover:-translate-y-1"
    >
      <ArrowUp className="size-5" />
    </button>
  );
}
