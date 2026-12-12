/**
 * src/types/domain.ts
 *
 * Fonte da verdade dos tipos do domínio "Avaliação Atitudinal".
 * Cada entidade do diagrama de classes (public/uml.png) e cada tabela do
 * diagrama ER (public/der.png) tem aqui um tipo correspondente.
 *
 * Convenções:
 * - `type` é o padrão; `interface` só quando houver extensão por herança.
 * - Enumerações são uniões de literais (nunca `enum`).
 * - Instantes (created_at/updated_at) viajam como string ISO 8601 com sufixo Z.
 * - Datas de calendário (sem hora) viajam como string "YYYY-MM-DD".
 * - Tipagem estrita: valores externos entram como `unknown` e passam por type guards.
 */

/* ------------------------------------------------------------------ */
/* Tipos primitivos nomeados                                           */
/* ------------------------------------------------------------------ */

/** Identificador UUID (v4), igual à coluna `id UUID PRIMARY KEY`. */
export type UUID = string;

/** Instante em ISO 8601 UTC, ex.: "2026-02-03T11:00:00.000Z" (TIMESTAMPTZ). */
export type IsoDateTime = string;

/** Data de calendário sem hora, ex.: "2026-03-15" (DATE). */
export type IsoDate = string;

/* ------------------------------------------------------------------ */
/* Enumerações (uniões de literais)                                    */
/* ------------------------------------------------------------------ */

/** Situação de matrícula do estudante. */
export type StudentStatus = "active" | "inactive" | "transferred";

/** Nota atitudinal em escala inteira de 1 (insuficiente) a 5 (excelente). */
export type AttitudeScore = 1 | 2 | 3 | 4 | 5;

/** Turno em que a turma funciona. */
export type Shift = "morning" | "afternoon" | "evening";

/** Listas de valores válidos — úteis para type guards, selects e CHECKs. */
export const STUDENT_STATUSES = ["active", "inactive", "transferred"] as const satisfies readonly StudentStatus[];
export const ATTITUDE_SCORES = [1, 2, 3, 4, 5] as const satisfies readonly AttitudeScore[];
export const SHIFTS = ["morning", "afternoon", "evening"] as const satisfies readonly Shift[];

/* ------------------------------------------------------------------ */
/* Campos comuns                                                       */
/* ------------------------------------------------------------------ */

/** Toda tabela tem id e created_at. */
type Entity = {
  readonly id: UUID;
  readonly createdAt: IsoDateTime;
};

/** Tabelas mutáveis também têm updated_at. */
type MutableEntity = Entity & {
  readonly updatedAt: IsoDateTime;
};

/* ------------------------------------------------------------------ */
/* Entidades do domínio                                                */
/* ------------------------------------------------------------------ */

/** Estudante — entidade central do sistema (tabela `students`). */
export type Student = MutableEntity & {
  readonly name: string;
  /** Matrícula escolar — identificador natural, UNIQUE no banco. */
  readonly registration: string;
  /** Turma atual do estudante (FK → class_groups.id). */
  readonly classGroupId: UUID;
  readonly status: StudentStatus;
};

/** Turma (tabela `class_groups`). */
export type ClassGroup = MutableEntity & {
  /** Nome de exibição, ex.: "9º Ano A". */
  readonly name: string;
  /** Ano letivo, ex.: 2026. */
  readonly schoolYear: number;
  readonly shift: Shift;
};

/** Professor que realiza as avaliações (tabela `teachers`). */
export type Teacher = MutableEntity & {
  readonly name: string;
  /** E-mail institucional — UNIQUE no banco. */
  readonly email: string;
};

/** Dimensão atitudinal avaliada (tabela `attitude_categories`). */
export type AttitudeCategory = MutableEntity & {
  /** Ex.: "Pontualidade", "Participação", "Respeito". UNIQUE no banco. */
  readonly name: string;
  readonly description: string;
};

/** Etapa avaliativa (bimestre) usada para consolidar as avaliações (tabela `terms`). */
export type Term = MutableEntity & {
  /** Ex.: "1º Bimestre". */
  readonly name: string;
  readonly schoolYear: number;
  readonly startsOn: IsoDate;
  readonly endsOn: IsoDate;
};

/**
 * Avaliação atitudinal — o encontro entre um professor, uma categoria
 * e um estudante em uma data, dentro de uma etapa (tabela `attitude_assessments`).
 */
export type AttitudeAssessment = MutableEntity & {
  readonly studentId: UUID;
  readonly teacherId: UUID;
  readonly categoryId: UUID;
  readonly termId: UUID;
  /** Dia da aula em que a atitude foi observada. */
  readonly assessedOn: IsoDate;
  readonly score: AttitudeScore;
  /** Observação livre do professor; `null` quando não houver. */
  readonly note: string | null;
};

/* ------------------------------------------------------------------ */
/* Contrato das Server Actions (Cap. 3, seção 3.4.12)                  */
/* ------------------------------------------------------------------ */

/**
 * Resultado de toda Server Action. O cliente é obrigado a verificar `ok`
 * antes de acessar `data`, transformando o tratamento de erro em decisão
 * obrigatória.
 */
export type ActionResult<T> =
  | { readonly ok: true; readonly data: T }
  | {
      readonly ok: false;
      readonly error: string;
      readonly fieldErrors?: Readonly<Record<string, readonly string[]>>;
    };

/* ------------------------------------------------------------------ */
/* Type guards (narrowing de `unknown`)                                */
/* ------------------------------------------------------------------ */

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

/**
 * Verifica se um valor tem o formato textual de um UUID. Usado nas rotas
 * dinâmicas antes de consultar os dados: um id malformado vira 404 em vez de
 * erro de banco (o PostgreSQL rejeita texto que não seja UUID).
 */
export function isUuid(value: unknown): value is UUID {
  return typeof value === "string" && UUID_PATTERN.test(value);
}

export function isStudentStatus(value: unknown): value is StudentStatus {
  return typeof value === "string" && (STUDENT_STATUSES as readonly string[]).includes(value);
}

export function isAttitudeScore(value: unknown): value is AttitudeScore {
  return typeof value === "number" && (ATTITUDE_SCORES as readonly number[]).includes(value);
}

/** Verifica se um valor externo (API, banco, mock) tem o formato de `Student`. */
export function isStudent(value: unknown): value is Student {
  return (
    isRecord(value) &&
    typeof value.id === "string" &&
    typeof value.name === "string" &&
    typeof value.registration === "string" &&
    typeof value.classGroupId === "string" &&
    isStudentStatus(value.status) &&
    typeof value.createdAt === "string" &&
    typeof value.updatedAt === "string"
  );
}
