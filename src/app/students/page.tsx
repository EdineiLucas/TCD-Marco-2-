import { StudentList } from "@/components/students/student-list";
import { listStudents } from "@/lib/data";

/**
 * Listagem de estudantes (Server Component assíncrono).
 
  Não há useEffect, useState nem estado de carregamento manual: enquanto o
  `await` não resolve, o Next exibe `loading.tsx`; se ele lançar, o Next exibe
  `error.tsx`. O filtro por texto é interação e fica em um componente cliente à parte.
 */
export default async function StudentsPage() {
  const students = await listStudents();

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold md:text-3xl">Estudantes</h1>

      {students.length === 0 ? (
        <p role="status" className="rounded-padrao border border-borda bg-superficie p-4">
          Nenhum estudante cadastrado.
        </p>
      ) : (
        <StudentList students={students} />
      )}
    </div>
  );
}
