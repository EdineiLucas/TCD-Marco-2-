/**
 * src/lib/supabase/env.ts
 *
 * Leitura validada das variáveis de ambiente do Supabase, compartilhada pelos
 * clientes de navegador e de servidor.
 *
 * Ambas as variáveis têm prefixo NEXT_PUBLIC_, ou seja, são embutidas no código que vai
 * para o navegador. Isso é seguro para a URL e para a chave publishable (ela foi feita para
 * ser pública; quem decide o que ela pode fazer são os privilégios do banco). A chave secreta
 * (service_role) NUNCA deve ter esse prefixo nem aparecer no repositório.
 */

export type SupabaseEnv = {
  readonly url: string;
  readonly publishableKey: string;
};

export function getSupabaseEnv(): SupabaseEnv {
  // O Next só substitui `process.env.NEXT_PUBLIC_*` quando o nome é escrito por extenso.
  // Por isso cada variável é lida diretamente, nunca por `process.env[nome]`.
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  if (!url || !publishableKey) {
    throw new Error(
      "Variáveis do Supabase ausentes: defina NEXT_PUBLIC_SUPABASE_URL e " +
        "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY (veja o .env.example).",
    );
  }

  return { url, publishableKey };
}
