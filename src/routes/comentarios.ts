import { Hono } from 'hono'
import { requireRol } from '../middleware/roles'
import type { Bindings, Variables } from '../index'

// Esta ruta puede ser montada en trabajos.ts o index.ts
const comentarios = new Hono<{ Bindings: Bindings; Variables: Variables }>()

comentarios.get('/', async (c) => {
  return c.json({ message: 'Listar comentarios - TODO' })
})

comentarios.post('/', requireRol('revisor', 'investigador'), async (c) => {
  return c.json({ message: 'Nuevo comentario - TODO' })
})

export default comentarios
