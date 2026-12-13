/**
 * src/lib/data/index.ts
 *
 * Camada de dados de estudantes, agora lendo do Supabase (Capítulo 9).
 *
 * As assinaturas são as mesmas da versão mock (`listStudents(): Promise<Student[]>` e
 * `getStudent(id): Promise<Student | null>`): só o corpo mudou. As páginas continuam sem
 * saber de onde os dados vêm.
 *
 * Este módulo usa o cliente de SERVIDOR, então só pode ser chamado de Server Components,
 * Server Actions e Route Handlers.
 */
import { createClient } from "@/lib/supabase/server";
import type { Database } from "@/types/database.types";
import {
  isStudentStatus,
  type IsoDateTime,
  type Student,
  type UUID,
} from "@/types/domain";

/** Linha da tabela `students`, como o banco a entrega (snake_case, tipos genéricos). */
type StudentRow = Database["public"]["Tables"]["students"]["Row"];

/**
 * O PostgREST devolve instantes como "2026-02-02T11:00:00+00:00". O domínio promete
 * ISO 8601 em UTC com "Z" (igual ao mock), então o valor é normalizado aqui.
 */
function toIsoUtc(value: string): IsoDateTime {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    throw new Error(`Data inválida retornada pelo banco: "${value}".`);
  }
  return date.toISOString();
}

/**
 * Converte uma linha do banco em um `Student` do domínio.
 * O mapeamento é necessário porque o banco usa snake_case e o domínio usa camelCase,
 * e porque `status` chega como `string` genérica (o CHECK do banco não vira tipo no TypeScript).
 */
function toStudent(row: StudentRow): Student {
  if (!isStudentStatus(row.status)) {
    throw new Error(`Status desconhecido no estudante ${row.id}: "${row.status}".`);
  }

  return {
    id: row.id,
    name: row.name,
    registration: row.registration,
    classGroupId: row.class_group_id,
    status: row.status,
    createdAt: toIsoUtc(row.created_at),
    updatedAt: toIsoUtc(row.updated_at),
  };
}

/** Retorna todos os estudantes, em ordem alfabética (desempate pela matrícula). */
export async function listStudents(): Promise<Student[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("students")
    .select("*")
    .order("name", { ascending: true })
    .order("registration", { ascending: true });

  if (error) throw new Error(`Erro ao listar estudantes: ${error.message}`);

  return data.map(toStudent);
}

/** Retorna um estudante pelo id, ou `null` quando não encontrado. */
export async function getStudent(id: UUID): Promise<Student | null> {
  const supabase = await createClient();

  // `maybeSingle` porque o resultado pode ser zero ou um registro; `single` trataria
  // "não encontrado" como erro.
  const { data, error } = await supabase.from("students").select("*").eq("id", id).maybeSingle();

  if (error) throw new Error(`Erro ao buscar estudante: ${error.message}`);
  if (!data) return null;

  return toStudent(data);
}
