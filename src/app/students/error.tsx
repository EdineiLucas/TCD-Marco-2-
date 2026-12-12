"use client";

import styles from "./state.module.css";

/**
 * Error boundary das rotas sob /students (listagem e detalhe).
 * Precisa ser Client Component porque o botão chama `reset`, que tenta renderizar a rota de novo.
 * Em produção o Next troca `error.message` por um texto genérico e expõe só o `digest`.
 */
export default function StudentsError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div role="alert" className={`${styles.message} ${styles.error}`}>
      <h2 className={styles.heading}>Não foi possível carregar os dados.</h2>
      <p className={styles.detail}>{error.message}</p>
      {error.digest && <p className={styles.detail}>Código do erro: {error.digest}</p>}
      <button type="button" className={styles.button} onClick={reset}>
        Tentar novamente
      </button>
    </div>
  );
}
