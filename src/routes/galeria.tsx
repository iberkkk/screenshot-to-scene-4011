import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Container, PageHero } from "@/components/site/ui";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { gallery, galleryCategories, type GalleryCategory } from "@/data/galeria";
import { images } from "@/data/images";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/galeria")({
  head: () => ({
    meta: pageMeta(
      "Galeria de imagens",
      "Galeria com imagens de jogadores, torcida, estádio, comemorações e jogos históricos do Corinthians.",
    ),
  }),
  component: Galeria,
});

const chip =
  "rounded-full border border-border px-4 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:border-brand hover:text-foreground data-[active=true]:border-primary data-[active=true]:bg-primary data-[active=true]:text-primary-foreground";

function Galeria() {
  const [category, setCategory] = useState<GalleryCategory | null>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const shown = category ? gallery.filter((g) => g.category === category) : gallery;
  const current = openIndex === null ? undefined : shown[openIndex];
  const step = (d: number) =>
    setOpenIndex((i) => (i === null ? i : (i + d + shown.length) % shown.length));

  return (
    <>
      <PageHero
        eyebrow="Em imagens"
        title="Galeria"
        description="Clique em uma imagem para ampliar. Todas as imagens são ilustrativas, não fotos reais."
        image={images.mosaico}
      />
      <Container className="space-y-8 pt-12">
        <div className="flex flex-wrap gap-2">
          <button type="button" className={chip} data-active={category === null} onClick={() => setCategory(null)}>
            Todas
          </button>
          {galleryCategories.map((c) => (
            <button key={c} type="button" className={chip} data-active={category === c} onClick={() => setCategory(c)}>
              {c}
            </button>
          ))}
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((g, i) => (
            <li key={g.id}>
              <button
                type="button"
                onClick={() => setOpenIndex(i)}
                aria-label={`Ampliar: ${g.title}`}
                className="card-lift group relative block aspect-[3/2] w-full overflow-hidden rounded-xl border border-border"
              >
                <img
                  src={g.src}
                  alt=""
                  loading="lazy"
                  className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-background to-transparent p-4 pt-12 text-left">
                  <span className="block text-[11px] font-semibold tracking-wider text-brand uppercase">
                    {g.category}
                  </span>
                  <span className="font-display text-2xl font-bold uppercase">{g.title}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </Container>

      <Dialog open={current !== undefined} onOpenChange={(o) => !o && setOpenIndex(null)}>
        <DialogContent className="max-w-5xl gap-3 border-border bg-card p-3 sm:p-4">
          {current ? (
            <>
              <img src={current.src} alt={current.title} className="max-h-[75vh] w-full rounded-md object-contain" />
              <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
                <div className="min-w-0">
                  <DialogTitle className="truncate font-display text-2xl uppercase">{current.title}</DialogTitle>
                  <DialogDescription>{current.category} · imagem ilustrativa</DialogDescription>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    aria-label="Imagem anterior"
                    onClick={() => step(-1)}
                    className="inline-flex size-10 items-center justify-center rounded-full border border-border hover:border-brand"
                  >
                    <ChevronLeft className="size-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Próxima imagem"
                    onClick={() => step(1)}
                    className="inline-flex size-10 items-center justify-center rounded-full border border-border hover:border-brand"
                  >
                    <ChevronRight className="size-5" />
                  </button>
                </div>
              </div>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </>
  );
}
