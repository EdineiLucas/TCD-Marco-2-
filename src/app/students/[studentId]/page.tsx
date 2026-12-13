import { notFound } from "next/navigation";
import { getStudent } from "@/lib/data";
import { formatDateTime, STATUS_LABEL } from "@/lib/students/format";
import { isUuid } from "@/types/domain";

type StudentDetailPageProps = {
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
      <h1 className="mb-6 text-2xl font-bold md:text-3xl">{student.name}</h1>

      <dl className="m-0 grid grid-cols-1 gap-4 rounded-card border border-borda bg-superficie p-4 sm:grid-cols-2 md:p-6 lg:grid-cols-3">
        <div>
          <dt className="text-sm text-texto-suave">Matrícula</dt>
          <dd className="m-0 mt-1 break-words font-medium">{student.registration}</dd>
        </div>
        <div>
          <dt className="text-sm text-texto-suave">Status</dt>
          <dd className="m-0 mt-1 break-words font-medium">{STATUS_LABEL[student.status]}</dd>
        </div>
        <div>
          <dt className="text-sm text-texto-suave">Turma (id)</dt>
          <dd className="m-0 mt-1 break-words font-medium">{student.classGroupId}</dd>
        </div>
        <div>
          <dt className="text-sm text-texto-suave">Cadastrado em</dt>
          <dd className="m-0 mt-1 break-words font-medium">
            <time dateTime={student.createdAt}>{formatDateTime(student.createdAt)}</time>
          </dd>
        </div>
        <div>
          <dt className="text-sm text-texto-suave">Atualizado em</dt>
          <dd className="m-0 mt-1 break-words font-medium">
            <time dateTime={student.updatedAt}>{formatDateTime(student.updatedAt)}</time>
          </dd>
        </div>
      </dl>
    </article>
  );
}
