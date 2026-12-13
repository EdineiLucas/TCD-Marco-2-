/**
 * src/lib/supabase/client.ts
 *
 * Cliente Supabase para uso no NAVEGADOR (Client Components).
 * A sessão é guardada em cookies, o que permite que o servidor a leia.
 *
 * Ainda não é usado por nenhuma tela: a leitura de estudantes acontece no servidor.
 * Ele passa a ser necessário quando houver interação no navegador (autenticação, no Cap. 10).
 */
import { createBrowserClient } from "@supabase/ssr";
import type { Database } from "@/types/database.types";
import { getSupabaseEnv } from "./env";

export function createClient() {
  const { url, publishableKey } = getSupabaseEnv();
  return createBrowserClient<Database>(url, publishableKey);
}
