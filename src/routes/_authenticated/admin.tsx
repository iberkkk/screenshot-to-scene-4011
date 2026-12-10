import { useState, type FormEvent } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { Container, DemoBadge, EmptyState } from "@/components/site/ui";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { imageLabels, type ImageKey } from "@/data/images";
import { supabase } from "@/integrations/supabase/client";
import { deleteContent, getIsAdmin, saveContent } from "@/lib/content.functions";
import { newsCategories, positions, saveInput, type DeleteInput } from "@/lib/content.schema";
import { formatDate, formatShortDate, formatTime } from "@/lib/format";
import { fanMessagesQuery, siteContentQuery } from "@/lib/queries";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/_authenticated/admin")({
  head: () => ({
    meta: [
      ...pageMeta("Administração", "Edite notícias, jogadores e jogos do Portal do Timão."),
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AdminPage,
});

type Table = "news" | "players" | "matches";
type Row = { id: string } & Record<string, unknown>;
type FormState = Record<string, string | boolean>;
type Option = { value: string; label: string };
type Field = {
  key: string;
  label: string;
  type: "text" | "textarea" | "number" | "select" | "datetime" | "checkbox";
  options?: Option[];
  wide?: boolean;
};

const opts = (values: readonly string[]): Option[] => values.map((v) => ({ value: v, label: v }));
const demoField: Field = { key: "is_demo", label: "Marcar como dado fictício", type: "checkbox", wide: true };

const fields: Record<Table, Field[]> = {
  news: [
    { key: "title", label: "Título", type: "text", wide: true },
    { key: "summary", label: "Resumo", type: "textarea", wide: true },
    { key: "category", label: "Categoria", type: "select", options: opts(newsCategories) },
    {
      key: "image",
      label: "Imagem",
      type: "select",
      options: (Object.keys(imageLabels) as ImageKey[]).map((k) => ({ value: k, label: imageLabels[k] })),
    },
    { key: "published_at", label: "Data", type: "datetime" },
    demoField,
  ],
  players: [
    { key: "name", label: "Nome completo", type: "text", wide: true },
    { key: "number", label: "Número da camisa", type: "number" },
    { key: "position", label: "Grupo", type: "select", options: opts(positions) },
    { key: "role", label: "Posição em campo", type: "text" },
    { key: "nationality", label: "Nacionalidade", type: "text" },
    { key: "age", label: "Idade", type: "number" },
    { key: "height", label: "Altura", type: "text" },
    { key: "foot", label: "Pé", type: "select", options: opts(["Destro", "Canhoto", "Ambidestro"]) },
    { key: "bio", label: "Informações", type: "textarea", wide: true },
    demoField,
  ],
  matches: [
    { key: "opponent", label: "Adversário", type: "text" },
    { key: "competition", label: "Campeonato", type: "text" },
    { key: "match_at", label: "Data e horário", type: "datetime" },
    { key: "venue", label: "Local", type: "text" },
    { key: "is_home", label: "Corinthians é o mandante", type: "checkbox", wide: true },
    { key: "score_corinthians", label: "Gols do Corinthians (vazio se ainda não jogou)", type: "number" },
    { key: "score_opponent", label: "Gols do adversário (vazio se ainda não jogou)", type: "number" },
    demoField,
  ],
};

const labels: Record<Table, { plural: string; add: string }> = {
  news: { plural: "Notícias", add: "Nova notícia" },
  players: { plural: "Jogadores", add: "Novo jogador" },
  matches: { plural: "Jogos", add: "Novo jogo" },
};

const pad = (n: number) => String(n).padStart(2, "0");
function toLocalInput(iso: string) {
  const d = new Date(iso);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function toForm(table: Table, row?: Row): FormState {
  const form: FormState = {};
  for (const f of fields[table]) {
    const value = row?.[f.key];
    if (f.type === "checkbox") form[f.key] = row ? value === true : f.key === "is_home";
    else if (f.type === "datetime")
      form[f.key] = toLocalInput(typeof value === "string" ? value : new Date().toISOString());
    else if (f.type === "select") form[f.key] = typeof value === "string" ? value : (f.options?.[0]?.value ?? "");
    else form[f.key] = value === null || value === undefined ? "" : String(value);
  }
  return form;
}

function toValues(table: Table, form: FormState): Record<string, unknown> {
  const values: Record<string, unknown> = {};
  for (const f of fields[table]) {
    const value = form[f.key];
    if (f.type === "checkbox") values[f.key] = value === true;
    else if (f.type === "number") values[f.key] = value === "" ? null : Number(value);
    else if (f.type === "datetime") {
      const d = new Date(String(value));
      values[f.key] = Number.isNaN(d.getTime()) ? "" : d.toISOString();
    } else values[f.key] = String(value ?? "");
  }
  return values;
}

function rowSummary(table: Table, row: Row): { title: string; detail: string } {
  const s = (k: string) => String(row[k] ?? "");
  if (table === "news") return { title: s("title"), detail: `${s("category")} · ${formatDate(s("published_at"))}` };
  if (table === "players") return { title: `${s("number")} · ${s("name")}`, detail: `${s("position")} · ${s("role")}` };
  const score = row["score_corinthians"] === null ? "a jogar" : `${s("score_corinthians")} x ${s("score_opponent")}`;
  return {
    title: `Corinthians x ${s("opponent")}`,
    detail: `${s("competition")} · ${formatShortDate(s("match_at"))} ${formatTime(s("match_at"))} · ${score}`,
  };
}

const inputClass =
  "w-full rounded-md border border-input bg-secondary/60 px-3 py-2 text-sm focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden";
const iconButton =
  "inline-flex size-9 shrink-0 items-center justify-center rounded-md border border-border transition-colors hover:border-brand";

function useContentMutations() {
  const queryClient = useQueryClient();
  const save = useServerFn(saveContent);
  const remove = useServerFn(deleteContent);
  const refresh = () =>
    Promise.all([
      queryClient.invalidateQueries({ queryKey: siteContentQuery.queryKey }),
      queryClient.invalidateQueries({ queryKey: fanMessagesQuery.queryKey }),
    ]);
  return {
    save: useMutation({ mutationFn: save, onSuccess: refresh }),
    remove: useMutation({ mutationFn: (data: DeleteInput) => remove({ data }), onSuccess: refresh }),
  };
}

function EntityPanel({ table, rows }: { table: Table; rows: Row[] }) {
  const { save, remove } = useContentMutations();
  const [editing, setEditing] = useState<{ id?: string; form: FormState } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const open = (row?: Row) => {
    setError(null);
    setEditing(row ? { id: row.id, form: toForm(table, row) } : { form: toForm(table) });
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    const parsed = saveInput.safeParse({
      table,
      ...(editing.id ? { id: editing.id } : {}),
      values: toValues(table, editing.form),
    });
    if (!parsed.success) {
      const issue = parsed.error.issues[0];
      const field = fields[table].find((f) => f.key === issue?.path.at(-1));
      setError(`Confira o campo “${field?.label ?? "destacado"}”.`);
      return;
    }
    setError(null);
    save.mutate(
      { data: parsed.data },
      {
        onSuccess: () => setEditing(null),
        onError: (err) => setError(err instanceof Error ? err.message : "Não foi possível salvar."),
      },
    );
  };

  return (
    <div className="space-y-4">
      <button
        type="button"
        onClick={() => open()}
        className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground"
      >
        <Plus className="size-4" /> {labels[table].add}
      </button>
      {rows.length === 0 ? <EmptyState>Nada cadastrado ainda.</EmptyState> : null}
      <ul className="divide-y divide-border rounded-xl border border-border bg-card">
        {rows.map((row) => {
          const { title, detail } = rowSummary(table, row);
          return (
            <li key={row.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 p-4">
              <div className="min-w-0">
                <p className="truncate font-medium">{title}</p>
                <p className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                  {detail}
                  {row["is_demo"] === true ? <DemoBadge /> : null}
                </p>
              </div>
              <div className="flex gap-2">
                <button type="button" aria-label={`Editar ${title}`} className={iconButton} onClick={() => open(row)}>
                  <Pencil className="size-4" />
                </button>
                <button
                  type="button"
                  aria-label={`Apagar ${title}`}
                  className={iconButton}
                  disabled={remove.isPending}
                  onClick={() => {
                    if (window.confirm(`Apagar “${title}”?`)) remove.mutate({ table, id: row.id });
                  }}
                >
                  <Trash2 className="size-4" />
                </button>
              </div>
            </li>
          );
        })}
      </ul>

      <Dialog open={editing !== null} onOpenChange={(o) => !o && setEditing(null)}>
        <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto border-border bg-card">
          <DialogTitle className="font-display text-3xl uppercase">
            {editing?.id ? "Editar" : labels[table].add}
          </DialogTitle>
          <DialogDescription>Preencha os campos e salve. A mudança aparece no site na hora.</DialogDescription>
          {editing ? (
            <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2" noValidate>
              {fields[table].map((f) => {
                const id = `${table}-${f.key}`;
                const value = editing.form[f.key];
                const set = (v: string | boolean) =>
                  setEditing({ ...editing, form: { ...editing.form, [f.key]: v } });
                if (f.type === "checkbox") {
                  return (
                    <label key={f.key} htmlFor={id} className="flex items-center gap-2 text-sm sm:col-span-2">
                      <input
                        id={id}
                        type="checkbox"
                        className="size-4 accent-(--brand)"
                        checked={value === true}
                        onChange={(e) => set(e.target.checked)}
                      />
                      {f.label}
                    </label>
                  );
                }
                return (
                  <div key={f.key} className={f.wide ? "sm:col-span-2" : undefined}>
                    <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
                      {f.label}
                    </label>
                    {f.type === "textarea" ? (
                      <textarea id={id} rows={3} className={inputClass} value={String(value)} onChange={(e) => set(e.target.value)} />
                    ) : f.type === "select" ? (
                      <select id={id} className={inputClass} value={String(value)} onChange={(e) => set(e.target.value)}>
                        {f.options?.map((o) => (
                          <option key={o.value} value={o.value}>
                            {o.label}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <input
                        id={id}
                        type={f.type === "datetime" ? "datetime-local" : f.type}
                        className={inputClass}
                        value={String(value)}
                        onChange={(e) => set(e.target.value)}
                      />
                    )}
                  </div>
                );
              })}
              {error ? (
                <p role="alert" className="text-sm text-destructive sm:col-span-2">
                  {error}
                </p>
              ) : null}
              <div className="flex gap-3 sm:col-span-2">
                <button
                  type="submit"
                  disabled={save.isPending}
                  className="rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground disabled:opacity-60"
                >
                  {save.isPending ? "Salvando..." : "Salvar"}
                </button>
                <button type="button" onClick={() => setEditing(null)} className="rounded-md border border-border px-5 py-2.5 text-sm">
                  Cancelar
                </button>
              </div>
            </form>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function MessagesPanel() {
  const { data } = useQuery(fanMessagesQuery);
  const { remove } = useContentMutations();
  const messages = data?.messages ?? [];
  if (messages.length === 0) return <EmptyState>Nenhuma mensagem no mural.</EmptyState>;
  return (
    <ul className="divide-y divide-border rounded-xl border border-border bg-card">
      {messages.map((m) => (
        <li key={m.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3 p-4">
          <div className="min-w-0">
            <p className="whitespace-pre-line">{m.message}</p>
            <p className="mt-1 text-sm text-muted-foreground">
              {m.name}
              {m.city ? ` · ${m.city}` : ""} · {formatDate(m.created_at)}
            </p>
          </div>
          <button
            type="button"
            aria-label={`Apagar mensagem de ${m.name}`}
            className={iconButton}
            disabled={remove.isPending}
            onClick={() => {
              if (window.confirm("Apagar esta mensagem?")) remove.mutate({ table: "fan_messages", id: m.id });
            }}
          >
            <Trash2 className="size-4" />
          </button>
        </li>
      ))}
    </ul>
  );
}

function AdminPage() {
  const { user } = Route.useRouteContext();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const checkAdmin = useServerFn(getIsAdmin);
  const admin = useQuery({ queryKey: ["is-admin", user.id], queryFn: () => checkAdmin() });
  const content = useQuery(siteContentQuery);

  const signOut = async () => {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    void navigate({ to: "/auth", replace: true });
  };

  return (
    <Container className="space-y-8 pt-12">
      <header className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4">
        <div className="min-w-0">
          <p className="text-xs font-semibold tracking-[0.25em] text-muted-foreground uppercase">Portal do Timão</p>
          <h1 className="mt-2 text-5xl font-extrabold">Administração</h1>
          <p className="mt-2 truncate text-sm text-muted-foreground">{user.email}</p>
        </div>
        <button type="button" onClick={() => void signOut()} className="rounded-md border border-border px-4 py-2 text-sm">
          Sair
        </button>
      </header>

      {admin.isPending ? (
        <p className="text-muted-foreground">Carregando...</p>
      ) : admin.data?.isAdmin !== true ? (
        <EmptyState>
          Esta conta não tem permissão de administrador. Entre com a conta do responsável pelo site.
        </EmptyState>
      ) : (
        <Tabs defaultValue="news">
          <TabsList>
            <TabsTrigger value="news">Notícias</TabsTrigger>
            <TabsTrigger value="players">Jogadores</TabsTrigger>
            <TabsTrigger value="matches">Jogos</TabsTrigger>
            <TabsTrigger value="messages">Mural</TabsTrigger>
          </TabsList>
          <TabsContent value="news" className="pt-4">
            <EntityPanel table="news" rows={content.data?.news ?? []} />
          </TabsContent>
          <TabsContent value="players" className="pt-4">
            <EntityPanel table="players" rows={content.data?.players ?? []} />
          </TabsContent>
          <TabsContent value="matches" className="pt-4">
            <EntityPanel table="matches" rows={content.data?.matches ?? []} />
          </TabsContent>
          <TabsContent value="messages" className="pt-4">
            <MessagesPanel />
          </TabsContent>
        </Tabs>
      )}
    </Container>
  );
}
