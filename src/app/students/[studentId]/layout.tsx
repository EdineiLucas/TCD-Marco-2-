import Link from "next/link";
import type { ReactNode } from "react";

/** Layout da rota de detalhe: acrescenta o link de volta à listagem. */
export default function StudentDetailLayout({ children }: { children: ReactNode }) {
  return (
    <div>
      <Link
        href="/students"
        className="mb-4 inline-block rounded-padrao text-sm font-medium text-primario underline underline-offset-2"
      >
        ← Voltar para os estudantes
      </Link>
      {children}
    </div>
  );
}
