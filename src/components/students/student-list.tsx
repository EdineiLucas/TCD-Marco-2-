"use client";

import Link from "next/link";
import { useState } from "react";
import { StudentCard } from "@/components/students/student-card";
import { TextField } from "@/components/ui/text-field";
import type { Student } from "@/types/domain";

/** Minúsculas e sem acentos, para "joao" encontrar "João". */
function normalize(text: string): string {
  return text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().trim();
}

/**
 * Lista com filtro por nome ou matrícula. Os dados já chegam prontos do servidor;
 * aqui só existe o estado da busca (a lista filtrada é derivada, não armazenada).
 */
export function StudentList({ students }: { students: readonly Student[] }) {
  const [query, setQuery] = useState("");

  const needle = normalize(query);
  const visible = needle
    ? students.filter((s) => normalize(`${s.name} ${s.registration}`).includes(needle))
    : students;

  return (
    <div className="grid gap-6">
      <div className="md:max-w-sm">
        <TextField
          type="search"
          label="Buscar por nome ou matrícula"
          placeholder="Ex.: Ana ou 2026-0003"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </div>

      <p role="status" className="text-sm text-texto-suave">
        {visible.length} de {students.length} estudantes
      </p>

      {visible.length === 0 ? (
        <p className="rounded-padrao border border-borda bg-superficie p-4">
          Nenhum estudante encontrado para “{query}”.
        </p>
      ) : (
        <ul
          aria-label="Lista de estudantes"
          className="m-0 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3"
        >
          {visible.map((student) => (
            <li key={student.id}>
              <Link
                href={`/students/${student.id}`}
                className="block h-full rounded-card text-inherit no-underline"
              >
                <StudentCard student={student} />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
