import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./layout.module.css";

/** Layout da rota de detalhe: acrescenta o link de volta à listagem. */
export default function StudentDetailLayout({ children }: { children: ReactNode }) {
  return (
    <div>
      <Link href="/students" className={styles.back}>
        ← Voltar para os estudantes
      </Link>
      {children}
    </div>
  );
}
