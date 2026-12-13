/**
 * src/lib/supabase/server.ts
 *
 * Cliente Supabase para uso no SERVIDOR (Server Components, Server Actions, Route Handlers).
 * Lê e escreve os cookies de sessão via `next/headers`.
 *
 * `import "server-only"` faz o build falhar se algum Client Component importar este módulo,
 * em vez de deixar o erro aparecer só em tempo de execução.
 */
import "server-only";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import type { Database } from "@/types/database.types";
import { getSupabaseEnv } from "./env";

export async function createClient() {
  // No Next.js 16, `cookies()` é assíncrono. Usá-lo também torna a rota dinâmica: a página é
  // renderizada a cada requisição, e não congelada no build. Por isso ele vem ANTES da leitura
  // das variáveis de ambiente: assim o `npm run build` não depende de um .env.local presente.
  const cookieStore = await cookies();
  const { url, publishableKey } = getSupabaseEnv();

  return createServerClient<Database>(url, publishableKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options));
        } catch {
          // `setAll` foi chamado a partir de um Server Component, onde cookies são somente
          // leitura. É seguro ignorar quando um proxy atualiza a sessão (Cap. 10).
        }
      },
    },
  });
}
