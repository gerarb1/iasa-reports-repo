import { createClient } from '@supabase/supabase-js'

// Utilidad para obtener el cliente de Supabase desde los bindings de Hono (Cloudflare Workers)
export const getSupabase = (env: { SUPABASE_URL: string; SUPABASE_SERVICE_ROLE_KEY: string }) => {
  return createClient(env.SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY)
}
