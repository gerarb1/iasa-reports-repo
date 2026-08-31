import { Hono } from 'hono'
import type { Bindings, Variables } from '../index'

const notificaciones = new Hono<{ Bindings: Bindings; Variables: Variables }>()

notificaciones.get('/', async (c) => {
  // Notificaciones del usuario
  return c.json({ message: 'Listar notificaciones del usuario - TODO' })
})

export default notificaciones
