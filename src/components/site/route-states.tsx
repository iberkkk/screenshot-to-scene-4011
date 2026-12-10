import { Link, useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { Container } from "./ui";

export function RouteError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <Container className="py-24 text-center">
      <h1 className="text-4xl font-bold">Não foi possível carregar esta página</h1>
      <p className="mt-3 text-muted-foreground">Tente de novo em instantes.</p>
      <button
        type="button"
        onClick={() => {
          void router.invalidate();
          reset();
        }}
        className="mt-6 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
      >
        Tentar de novo
      </button>
    </Container>
  );
}

export function RouteNotFound() {
  return (
    <Container className="py-24 text-center">
      <h1 className="text-4xl font-bold">Página não encontrada</h1>
      <Link to="/" className="mt-6 inline-block underline underline-offset-4">
        Voltar ao início
      </Link>
    </Container>
  );
}
