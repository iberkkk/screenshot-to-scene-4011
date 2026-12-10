import { useEffect, useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { LovableMark } from "@lovable.dev/cloud-auth-js/react";
import { Container, Crest } from "@/components/site/ui";
import { Button } from "@/components/ui/button";
import { lovable } from "@/integrations/lovable/index";
import { supabase } from "@/integrations/supabase/client";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      ...pageMeta("Entrar", "Acesso à área de administração do Portal do Timão."),
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AuthPage,
});

function GoogleLogo() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" className="size-[18px]">
      <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z" />
      <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z" />
      <path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z" />
      <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z" />
    </svg>
  );
}

function AuthPage() {
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    void supabase.auth.getSession().then(({ data }) => {
      if (data.session) void navigate({ to: "/admin", replace: true });
    });
  }, [navigate]);

  const signIn = async (provider: "google" | "lovable") => {
    setError(null);
    setBusy(true);
    const result = await lovable.auth.signInWithOAuth(provider, {
      redirect_uri: `${window.location.origin}/auth`,
    });
    if (result.redirected) return;
    setBusy(false);
    if (result.error) {
      setError("Não foi possível entrar. Tente de novo.");
      return;
    }
    void navigate({ to: "/admin", replace: true });
  };

  return (
    <Container className="flex justify-center py-24">
      <div className="w-full max-w-sm rounded-2xl border border-border bg-card p-8 text-center">
        <Crest className="mx-auto size-20" priority />
        <h1 className="mt-6 text-4xl font-bold">Área de administração</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Entre para editar notícias, jogadores e jogos.
        </p>
        <div className="mt-8 grid gap-3">
          {/* Google's brand rules fix these colors, so they are not theme tokens. */}
          <button
            type="button"
            disabled={busy}
            onClick={() => void signIn("google")}
            className="inline-flex h-10 items-center justify-center gap-2.5 rounded-md border border-[#8E918F] bg-[#131314] px-3 text-sm font-medium text-[#E3E3E3] disabled:opacity-60"
          >
            <GoogleLogo />
            Continuar com Google
          </button>
          <Button
            type="button"
            variant="outline"
            className="h-10"
            disabled={busy}
            onClick={() => void signIn("lovable")}
          >
            <LovableMark className="size-[18px]" />
            Continuar com Lovable
          </Button>
        </div>
        {error ? (
          <p role="alert" className="mt-4 text-sm text-destructive">
            {error}
          </p>
        ) : null}
      </div>
    </Container>
  );
}
