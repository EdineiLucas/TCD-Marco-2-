import Link from "next/link";
import styles from "./not-found.module.css";

/** 404 global: rotas inexistentes e `notFound()` chamado em qualquer página. */
export default function NotFound() {
  return (
    <main className={styles.main}>
      <h1 className={styles.code}>404</h1>
      <p className={styles.text}>Página não encontrada.</p>
      <Link href="/students" className={styles.link}>
        Voltar para os estudantes
      </Link>
    </main>
  );
}
