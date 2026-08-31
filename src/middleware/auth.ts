import { createMiddleware } from 'hono/factory'
import { createClient } from '@supabase/supabase-js'
import type { Bindings, Variables } from '../index'

export const authMiddleware = createMiddleware<{ Bindings: Bindings; Variables: Variables }>(
  async (c, next) => {
    const authHeader = c.req.header('Authorization')
    if (!authHeader?.startsWith('Bearer ')) {
      return c.json({ error: 'No autorizado' }, 401)
    }
    const token = authHeader.replace('Bearer ', '')
    const supabase = createClient(c.env.SUPABASE_URL, c.env.SUPABASE_SERVICE_ROLE_KEY)

    const { data: { user }, error } = await supabase.auth.getUser(token)
    if (error || !user) return c.json({ error: 'Token inválido' }, 401)

    const { data: perfil } = await supabase
      .from('perfiles')
      .select('rol, activo')
      .eq('id', user.id)
      .single()

    if (!perfil || !perfil.activo) {
      return c.json({ error: 'Cuenta inactiva o sin perfil' }, 403)
    }

    c.set('usuario', { id: user.id, rol: perfil.rol })
    await next()
  }
)
