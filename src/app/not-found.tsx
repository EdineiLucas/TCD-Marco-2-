import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

/** 404 global: rotas inexistentes e `notFound()` chamado em qualquer página. */
export default function NotFound() {
  return (
    <main className="mx-auto max-w-xl px-gutter py-16 text-center">
      <h1 className="text-5xl font-bold">404</h1>
      <p className="mb-6 mt-2 text-texto-suave">Página não encontrada.</p>
      <Link href="/students" className={buttonVariants()}>
        Voltar para os estudantes
      </Link>
    </main>
  );
}
