/**
 * src/lib/data/index.ts
 *
 * Funções de leitura da camada mock. As assinaturas são as mesmas que as
 * funções terão quando passarem a consultar o Supabase (Capítulo 9):
 * a interface não precisará mudar.
 */
import { isStudent, type Student, type UUID } from "@/types/domain";
import { MOCK_STUDENTS } from "./students";

const MIN_DELAY_MS = 500;
const MAX_DELAY_MS = 1000;

/** Simula latência de rede entre 500 e 1000 ms. */
function delay(): Promise<void> {
  const ms = MIN_DELAY_MS + Math.floor(Math.random() * (MAX_DELAY_MS - MIN_DELAY_MS + 1));
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Garante que o mock está íntegro. Se alguém remover um campo de um estudante
 * (e ignorar o erro do `tsc`), a falha aparece no estado de erro da página
 * em vez de virar `undefined` silencioso na tela.
 */
function assertValidStudents(data: readonly unknown[]): asserts data is readonly Student[] {
  const invalidIndex = data.findIndex((item) => !isStudent(item));
  if (invalidIndex !== -1) {
    throw new Error(`Dados de estudante inválidos na posição ${invalidIndex}.`);
  }
}

/** Retorna todos os estudantes (cópia — o array original nunca é exposto). */
export async function listStudents(): Promise<Student[]> {
  await delay();
  assertValidStudents(MOCK_STUDENTS);
  return [...MOCK_STUDENTS];
}

/** Retorna um estudante pelo id, ou `null` quando não encontrado. */
export async function getStudent(id: UUID): Promise<Student | null> {
  await delay();
  const found = MOCK_STUDENTS.find((student) => student.id === id);
  return found ? { ...found } : null;
}
