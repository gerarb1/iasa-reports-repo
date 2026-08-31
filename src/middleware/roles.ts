import { createMiddleware } from 'hono/factory'
import type { Bindings, Variables } from '../index'

export const requireRol = (...roles: Array<'admin' | 'revisor' | 'investigador'>) =>
  createMiddleware<{ Bindings: Bindings; Variables: Variables }>(async (c, next) => {
    const usuario = c.get('usuario')
    if (!roles.includes(usuario.rol)) {
      return c.json({ error: 'No tienes permiso para esta acción' }, 403)
    }
    await next()
  })
