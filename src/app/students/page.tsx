import Link from "next/link";
import { StudentCard } from "@/components/students/student-card";
import { listStudents } from "@/lib/data";
import styles from "./page.module.css";

/**
 * Listagem de estudantes (Server Component assíncrono).
 *
 * Não há useEffect, useState nem estado de carregamento manual: enquanto o
 * `await` não resolve, o Next exibe `loading.tsx`; se ele lançar, o Next exibe
 * `error.tsx`. O estado "vazio" continua derivado de `students.length === 0`.
 */
export default async function StudentsPage() {
  const students = await listStudents();

  return (
    <div>
      <h1 className={styles.title}>Estudantes</h1>

      {students.length === 0 ? (
        <p role="status" className={styles.message}>
          Nenhum estudante cadastrado.
        </p>
      ) : (
        <ul className={styles.list} aria-label="Lista de estudantes">
          {students.map((student) => (
            <li key={student.id}>
              <Link href={`/students/${student.id}`} className={styles.link}>
                <StudentCard student={student} />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
