import Link from "next/link";
import type { ReactNode } from "react";
import { ThemeToggle } from "@/components/theme/theme-toggle";

/**
  Layout compartilhado por todas as rotas sob /students (listagem e detalhe).
  Permanece montado ao navegar entre elas: o cabeçalho não é recriado.
 */
export default function StudentsLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-10 focus:rounded-padrao focus:bg-primario focus:px-3 focus:py-2 focus:text-primario-contraste"
      >
        Pular para o conteúdo
      </a>
      <header className="border-b border-borda bg-superficie">
        <div className="mx-auto flex max-w-pagina items-center justify-between gap-4 px-gutter py-4">
          <Link href="/students" className="rounded-padrao text-lg font-bold text-texto no-underline">
            Avaliação Atitudinal
          </Link>
          <ThemeToggle />
        </div>
      </header>
      <main id="conteudo" className="mx-auto max-w-pagina px-gutter py-6 md:py-8">
        {children}
      </main>
    </div>
  );
}
