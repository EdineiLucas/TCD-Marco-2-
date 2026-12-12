"use client";

import { STATUS_LABEL } from "@/lib/students/format";
import type { Student } from "@/types/domain";
import styles from "./student-card.module.css";

export type StudentCardProps = {
  student: Student;
  /** Nome da turma, se a página quiser exibi-lo (o card não busca dados). */
  classGroupName?: string;
  /** Média atitudinal já calculada pela página (1 a 5). */
  averageScore?: number;
  /** Ação de seleção vinda do pai; sem ela, o card não tem botão. */
  onSelect?: (studentId: Student["id"]) => void;
};

export function StudentCard({ student, classGroupName, averageScore, onSelect }: StudentCardProps) {
  const statusLabel = STATUS_LABEL[student.status];

  return (
    <article className={styles.card} aria-label={`Estudante ${student.name}`}>
      <header className={styles.header}>
        <span className={styles.avatar} role="img" aria-label={`Iniciais de ${student.name}`}>
          {initials(student.name)}
        </span>
        <h2 className={styles.name}>{student.name}</h2>
      </header>

      <dl className={styles.details}>
        <div>
          <dt>Matrícula</dt>
          <dd>{student.registration}</dd>
        </div>
        <div>
          <dt>Status</dt>
          <dd>
            <span
              className={`${styles.dot} ${styles[student.status]}`}
              role="img"
              aria-label={`Indicador de status: ${statusLabel}`}
            />
            {statusLabel}
          </dd>
        </div>
        {classGroupName !== undefined && (
          <div>
            <dt>Turma</dt>
            <dd>{classGroupName}</dd>
          </div>
        )}
        {averageScore !== undefined && (
          <div>
            <dt>Média atitudinal</dt>
            <dd>{averageScore.toFixed(1)} / 5</dd>
          </div>
        )}
      </dl>

      {onSelect && (
        <button
          type="button"
          className={styles.button}
          onClick={() => onSelect(student.id)}
          aria-label={`Ver avaliações de ${student.name}`}
        >
          Ver avaliações
        </button>
      )}
    </article>
  );
}

function initials(name: string): string {
  const parts = name.trim().split(/\s+/);
  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? parts[parts.length - 1]?.[0] ?? "" : "";
  return (first + last).toUpperCase();
}
