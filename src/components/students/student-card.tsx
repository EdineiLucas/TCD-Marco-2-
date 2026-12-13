import { STATUS_LABEL } from "@/lib/students/format";
import type { Student, StudentStatus } from "@/types/domain";

/**
  Componente de apresentação puro: não tem estado, efeitos nem eventos, então não usa
  "use client" e só envia HTML ao navegador. Quando uma tela precisar de interação.
 */
export type StudentCardProps = {
  student: Student;
  classGroupName?: string;
  /** Média atitudinal já calculada pela página (1 a 5). */
  averageScore?: number;
};

const STATUS_DOT: Record<StudentStatus, string> = {
  active: "bg-status-ativo",
  inactive: "bg-status-inativo",
  transferred: "bg-status-transferido",
};

export function StudentCard({ student, classGroupName, averageScore }: StudentCardProps) {
  const statusLabel = STATUS_LABEL[student.status];

  return (
    <article
      aria-label={`Estudante ${student.name}`}
      className="flex h-full flex-col gap-3 rounded-card border border-borda bg-superficie p-4 transition-colors hover:border-primario md:p-5"
    >
      <header className="flex items-center gap-3">
        <span
          role="img"
          aria-label={`Iniciais de ${student.name}`}
          className="inline-grid size-10 shrink-0 place-items-center rounded-full bg-primario-suave text-sm font-semibold text-primario-suave-texto"
        >
          {initials(student.name)}
        </span>
        <h2 className="m-0 text-base font-semibold">{student.name}</h2>
      </header>

      <dl className="m-0 grid gap-1">
        <div className="flex justify-between gap-4">
          <dt className="text-texto-suave">Matrícula</dt>
          <dd className="m-0 font-medium">{student.registration}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-texto-suave">Status</dt>
          <dd className="m-0 inline-flex items-center gap-2 font-medium">
            <span
              role="img"
              aria-label={`Indicador de status: ${statusLabel}`}
              className={`size-2.5 rounded-full ${STATUS_DOT[student.status]}`}
            />
            {statusLabel}
          </dd>
        </div>
        {classGroupName !== undefined && (
          <div className="flex justify-between gap-4">
            <dt className="text-texto-suave">Turma</dt>
            <dd className="m-0 font-medium">{classGroupName}</dd>
          </div>
        )}
        {averageScore !== undefined && (
          <div className="flex justify-between gap-4">
            <dt className="text-texto-suave">Média atitudinal</dt>
            <dd className="m-0 font-medium">{averageScore.toFixed(1)} / 5</dd>
          </div>
        )}
      </dl>
    </article>
  );
}

function initials(name: string): string {
  const parts = name.trim().split(/\s+/);
  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? parts[parts.length - 1]?.[0] ?? "" : "";
  return (first + last).toUpperCase();
}
