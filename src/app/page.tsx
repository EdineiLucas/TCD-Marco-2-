import { redirect } from "next/navigation";

/** A listagem de estudantes é o ponto de entrada do sistema: a raiz redireciona para ela. */
export default function HomePage() {
  redirect("/students");
}
