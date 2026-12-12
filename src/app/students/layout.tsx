import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./layout.module.css";

/**
 * Layout compartilhado por todas as rotas sob /students (listagem e detalhe).
 * Permanece montado ao navegar entre elas: o cabeçalho não é recriado.
 */
export default function StudentsLayout({ children }: { children: ReactNode }) {
  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link href="/students" className={styles.brand}>
            Avaliação Atitudinal
          </Link>
        </div>
      </header>
      <main className={styles.main}>{children}</main>
    </div>
  );
}
