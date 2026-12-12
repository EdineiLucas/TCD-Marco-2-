import { notFound } from "next/navigation";
import { getStudent } from "@/lib/data";
import { formatDateTime, STATUS_LABEL } from "@/lib/students/format";
import { isUuid } from "@/types/domain";
import styles from "./page.module.css";

type StudentDetailPageProps = {
  /** No Next.js 16, `params` é uma Promise e precisa de `await`. */
  params: Promise<{ studentId: string }>;
};

/** Detalhe de um estudante (Server Component assíncrono com rota dinâmica). */
export default async function StudentDetailPage({ params }: StudentDetailPageProps) {
  const { studentId } = await params;

  // Id malformado nunca chega à camada de dados: vira 404 direto.
  if (!isUuid(studentId)) notFound();

  const student = await getStudent(studentId);
  if (!student) notFound();

  return (
    <article>
      <h1 className={styles.title}>{student.name}</h1>

      <dl className={styles.details}>
        <div>
          <dt>Matrícula</dt>
          <dd>{student.registration}</dd>
        </div>
        <div>
          <dt>Status</dt>
          <dd>{STATUS_LABEL[student.status]}</dd>
        </div>
        <div>
          <dt>Turma (id)</dt>
          <dd>{student.classGroupId}</dd>
        </div>
        <div>
          <dt>Cadastrado em</dt>
          <dd>
            <time dateTime={student.createdAt}>{formatDateTime(student.createdAt)}</time>
          </dd>
        </div>
        <div>
          <dt>Atualizado em</dt>
          <dd>
            <time dateTime={student.updatedAt}>{formatDateTime(student.updatedAt)}</time>
          </dd>
        </div>
      </dl>
    </article>
  );
}
