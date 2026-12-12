import styles from "./state.module.css";

/**
 * Exibido pelo Next (via Suspense) enquanto a página de /students aguarda os dados.
 * É apenas HTML, então pode continuar Server Component.
 */
export default function StudentsLoading() {
  return (
    <p role="status" className={styles.message}>
      Carregando…
    </p>
  );
}
