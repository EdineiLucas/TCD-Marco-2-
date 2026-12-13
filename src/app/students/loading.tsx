/**
  Exibido pelo Next (via Suspense) enquanto a página de /students aguarda os dados.
 */
export default function StudentsLoading() {
  return (
    <p
      role="status"
      className="rounded-padrao border border-borda bg-superficie p-4 text-texto-suave motion-safe:animate-pulse"
    >
      Carregando…
    </p>
  );
}
