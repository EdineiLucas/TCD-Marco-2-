/**
 * src/lib/students/format.ts
 *
 * Funções puras de apresentação compartilhadas entre Server e Client Components.
 * Ficam fora de qualquer arquivo "use client" de propósito: um Server Component
 * não consegue importar valores (só componentes) de um módulo cliente.
 */
import type { IsoDateTime, StudentStatus } from "@/types/domain";

/** Rótulos legíveis para cada status. */
export const STATUS_LABEL: Record<StudentStatus, string> = {
  active: "Ativo",
  inactive: "Inativo",
  transferred: "Transferido",
};

/** Instantes são exibidos no fuso da escola, independentemente de onde o servidor roda. */
const dateTimeFormatter = new Intl.DateTimeFormat("pt-BR", {
  dateStyle: "short",
  timeStyle: "short",
  timeZone: "America/Sao_Paulo",
});

/** "2026-02-02T11:00:00.000Z" → "02/02/2026, 08:00". Valor inválido é devolvido como veio. */
export function formatDateTime(iso: IsoDateTime): string {
  const date = new Date(iso);
  return Number.isNaN(date.getTime()) ? iso : dateTimeFormatter.format(date);
}
