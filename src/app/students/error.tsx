"use client";

import { Button } from "@/components/ui/button";

/**
  Error boundary das rotas sob /students (listagem e detalhe).
  Precisa ser Client Component porque o botão chama `reset`, que tenta renderizar a rota de novo.
  Em produção o Next troca `error.message` por um texto genérico e expõe só o `digest`.
 */
export default function StudentsError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div
      role="alert"
      className="rounded-card border border-erro-borda bg-erro-fundo p-4 text-erro-texto"
    >
      <h2 className="mb-2 text-lg font-bold">Não foi possível carregar os dados.</h2>
      <p className="mb-2 break-words">{error.message}</p>
      {error.digest && <p className="mb-2 text-sm">Código do erro: {error.digest}</p>}
      <Button variant="danger" onClick={reset} className="mt-2">
        Tentar novamente
      </Button>
    </div>
  );
}
